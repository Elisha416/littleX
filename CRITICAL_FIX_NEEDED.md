# 🚨 Critical Fix: User Profile Isolation

## Problem

New users see other users' usernames instead of being able to create their own. This happens because:

1. `visit_profile` walker visits ANY profile from root: `[-->(`?Profile)]`
2. All users share the same graph space
3. No user-specific root nodes or profile isolation

## Root Cause

```jac
impl visit_profile.visit_profile {
    visit [-->(`?Profile)] else {
        new_profile = here ++> Profile();
        grant(new_profile[0], level=ConnectPerm);
        visit new_profile;
    }
}
```

This visits the FIRST profile it finds, not the authenticated user's profile.

## Solution Options

### Option 1: User-Specific Root Nodes (Recommended)

Each authenticated user gets their own root node in the graph.

**Backend Changes:**
```jac
impl visit_profile.visit_profile {
    # Get user ID from auth context
    user_id = visitor.user_id;  # From JWT token
    
    # Find or create user-specific profile
    user_profiles = [-->(`?Profile)];
    user_profile = None;
    
    for profile in user_profiles {
        if profile.user_id == user_id {
            user_profile = profile;
            break;
        }
    }
    
    if not user_profile {
        new_profile = here ++> Profile();
        new_profile[0].user_id = user_id;
        grant(new_profile[0], level=ConnectPerm);
        visit new_profile;
    } else {
        visit user_profile;
    }
}
```

**Profile Node Update:**
```jac
node Profile {
    has user_id: str;  # Link to auth user
    has username: str = "";
    has bio: str = "";
    has interests: list = [];
}
```

### Option 2: Email-Based Profile Lookup

Use email from auth to find the correct profile.

**Backend Changes:**
```jac
node Profile {
    has email: str;  # From registration
    has username: str = "";
    has bio: str = "";
    has interests: list = [];
}

impl visit_profile.visit_profile {
    user_email = visitor.email;  # From JWT
    
    # Find profile by email
    all_profiles = [-->(`?Profile)];
    user_profile = None;
    
    for profile in all_profiles {
        if profile.email == user_email {
            user_profile = profile;
            break;
        }
    }
    
    if not user_profile {
        new_profile = here ++> Profile();
        new_profile[0].email = user_email;
        grant(new_profile[0], level=ConnectPerm);
        visit new_profile;
    } else {
        visit user_profile;
    }
}
```

### Option 3: Quick Fix - Check Username Before Showing Dialog

**Frontend Fix (Temporary):**

In `littleX_FE/modules/tweet/pages/TweetPage.tsx`:

```typescript
// Change from:
if (profile?.user?.username === "") {
    return (
      <ProtectedRoute>
        <CheckProfile open={true} isLoading={isLoading} />
      </ProtectedRoute>
    );
}

// To:
if (userData.email && profile?.user?.username === "" && !profile?.user?.id) {
    return (
      <ProtectedRoute>
        <CheckProfile open={true} isLoading={isLoading} />
      </ProtectedRoute>
    );
}
```

This prevents showing the dialog if the profile belongs to someone else.

## Recommended Implementation

### Step 1: Add user_id to Profile Node

```jac
node Profile {
    has user_id: str;  # JWT user ID
    has email: str;    # User email
    has username: str = "";
    has bio: str = "";
    has interests: list = [];
}
```

### Step 2: Update visit_profile Walker

```jac
impl visit_profile.visit_profile {
    # Extract user_id from JWT token (passed by Jac auth)
    user_id = visitor.user_id if hasattr(visitor, 'user_id') else "";
    
    if not user_id {
        report {"error": "Authentication required"};
        disengage;
    }
    
    # Find user's profile
    all_profiles = [-->(`?Profile)];
    for profile in all_profiles {
        if profile.user_id == user_id {
            visit profile;
            return;
        }
    }
    
    # Create new profile for this user
    new_profile = here ++> Profile();
    new_profile[0].user_id = user_id;
    grant(new_profile[0], level=ConnectPerm);
    visit new_profile;
}
```

### Step 3: Update Registration

When user registers, create their profile with user_id:

```jac
walker register_user {
    has email: str;
    has password: str;
    
    can register with `root entry {
        # Create auth user (existing logic)
        # ...
        
        # Create profile for this user
        new_profile = here ++> Profile();
        new_profile[0].user_id = created_user_id;
        new_profile[0].email = self.email;
        grant(new_profile[0], level=ConnectPerm);
    }
}
```

## Testing After Fix

1. Clear all data (restart backend)
2. Register User A with email: usera@test.com
3. Set username: "UserA"
4. Logout
5. Register User B with email: userb@test.com
6. Should see empty username field (not "UserA")
7. Set username: "UserB"
8. Both users should have separate profiles

## Impact

**Without Fix:**
- ❌ All users share profiles
- ❌ Username conflicts
- ❌ Data leakage between users
- ❌ Security issue

**With Fix:**
- ✅ Each user has isolated profile
- ✅ No username conflicts
- ✅ Proper data isolation
- ✅ Secure multi-user system

## Priority

**CRITICAL** - This must be fixed before production deployment.

## Workaround (Temporary)

For testing/demo purposes:
1. Use only one user account
2. Clear browser localStorage between users
3. Restart backend between user switches

## Status

⚠️ **NEEDS FIX** - User profile isolation not implemented

This is the most critical issue preventing multi-user functionality.
