import React, { useContext } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { BottomNavigation, BottomNavigationAction, Box } from '@mui/material';
import { AccountBalanceWalletOutlined, GroupsOutlined, Settings } from '@mui/icons-material';
import { usePendingInviteCountForNodes } from 'src/context/families';
import { useControlledNodeIds } from 'src/hooks/useControlledNodeIds';
import { InviteNotificationBadge } from 'src/components/Families/InviteNotificationBadge';
import { AppContext } from '../context/main';
import { Delegate, Bonding } from '../svg-icons';

const iconSx = { fontSize: 22, color: 'inherit' };

/** Navigation for screens too narrow for the sidebar, which `ApplicationLayout` hides below `lg`. */
export const BottomNav = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { isAdminAddress } = useContext(AppContext);
  const familyInviteCount = usePendingInviteCountForNodes(useControlledNodeIds());

  const items = [
    { label: 'Balance', route: '/balance', icon: <AccountBalanceWalletOutlined sx={iconSx} /> },
    { label: 'Delegation', route: '/delegation', icon: <Delegate sx={iconSx} /> },
    { label: 'Bonding', route: '/bonding', icon: <Bonding sx={iconSx} /> },
    {
      label: 'Family',
      route: '/family',
      icon: (
        <InviteNotificationBadge badgeContent={familyInviteCount} overlap="circular">
          <GroupsOutlined sx={iconSx} />
        </InviteNotificationBadge>
      ),
    },
    ...(isAdminAddress ? [{ label: 'Admin', route: '/admin', icon: <Settings sx={iconSx} /> }] : []),
  ];

  return (
    <Box
      component="nav"
      sx={{
        display: { xs: 'block', lg: 'none' },
        flexShrink: 0,
        mx: { xs: -2, md: -3 },
        borderTop: (t) => `1px solid ${t.palette.divider}`,
      }}
    >
      <BottomNavigation
        showLabels
        value={items.find(({ route }) => pathname.startsWith(route))?.route ?? false}
        onChange={(_event, route: string) => navigate(route)}
        sx={{ bgcolor: 'nym.nymWallet.nav.background', height: 60 }}
      >
        {items.map(({ label, route, icon }) => (
          <BottomNavigationAction key={route} label={label} value={route} icon={icon} sx={{ minWidth: 0, px: 0.5 }} />
        ))}
      </BottomNavigation>
    </Box>
  );
};
