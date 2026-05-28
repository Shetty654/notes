export const ROLES = {
    user: "USER",
    admin: "ADMIN"
  };
  
  export const SCOPES = {
    canCreateNote: "can-create-note",
    canEditOwnNote: "can-edit-own-note",
    canEditAnyNote: "can-edit-any-note",
    canDeleteOwnNote: "can-delete-own-note",
    canDeleteAnyNote: "can-delete-any-note",
    canViewAllNotes: "can-view-all-notes",
    canViewOwnNotes: "can-view-own-notes",
    canViewOwnReadingList: "can-view-own-reading-list",
    canViewOwnTodos: "can-view-own-todos",
    
    canViewUsers: "can-view-users",
    canEditUsers: "can-edit-users",
    canDeleteUsers: "can-delete-users",
    canChangeUserRole: "can-change-user-role",
    
    canViewDashboard: "can-view-dashboard",
    canViewAnalytics: "can-view-analytics",
    canViewLogs: "can-view-logs",
    canEditSettings: "can-edit-settings",
    
    canCreateTag: "can-create-tag",
    canDeleteTag: "can-delete-tag",
  };
  
  export const PERMISSIONS = {
    [ROLES.user]: [
      SCOPES.canCreateNote,
      SCOPES.canEditOwnNote,
      SCOPES.canDeleteOwnNote,
      SCOPES.canCreateTag,
      SCOPES.canViewOwnNotes,
      SCOPES.canViewOwnTodos,
      SCOPES.canViewOwnReadingList,
    ],
    [ROLES.admin]: [
      SCOPES.canCreateNote,
      SCOPES.canEditOwnNote,
      SCOPES.canEditAnyNote,
      SCOPES.canDeleteOwnNote,
      SCOPES.canDeleteAnyNote,
      SCOPES.canViewAllNotes,
      SCOPES.canViewUsers,
      SCOPES.canEditUsers,
      SCOPES.canDeleteUsers,
      SCOPES.canChangeUserRole,
      SCOPES.canViewDashboard,
      SCOPES.canViewAnalytics,
      SCOPES.canViewLogs,
      SCOPES.canEditSettings,
      SCOPES.canCreateTag,
      SCOPES.canDeleteTag,
    ],
  };