export const sidebarStyles = {
  container: {
    display: 'flex'
  },
  drawer: (isCollapsed) => ({
    width: isCollapsed ? 80 : 240,
    flexShrink: 0,
    '& .MuiDrawer-paper': {
      width: isCollapsed ? 80 : 240,
      boxSizing: 'border-box',
      backgroundColor: '#fff',
      transition: 'width 225ms cubic-bezier(0.4, 0, 0.6, 1) 0ms',
    },
  }),
  logoContainer: {
    p: 2,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  listItem: {
    minHeight: 48,
    px: 2.5,
    '&:hover': {
      backgroundColor: 'rgba(0, 0, 0, 0.04)',
    },
  },
  listItemIcon: (isCollapsed) => ({
    minWidth: 0,
    mr: isCollapsed ? 'auto' : 3,
    justifyContent: 'center',
  }),
  listItemText: (isCollapsed, isSelected) => ({
    opacity: isCollapsed ? 0 : 1,
    color: isSelected ? 'primary.main' : 'inherit',
  }),
  secondaryDrawer: {
    width: 240,
    flexShrink: 0,
    marginLeft: '80px',
    '& .MuiDrawer-paper': {
      width: 240,
      marginLeft: '80px',
      boxSizing: 'border-box',
      backgroundColor: '#fff',
      borderLeft: '1px solid rgba(0, 0, 0, 0.12)',
    },
  },
  secondaryDrawerContent: {
    p: 2
  }
}; 