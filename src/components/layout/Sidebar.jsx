import React from 'react'
import { NavLink } from 'react-router-dom'
import { Card, Typography, List, ListItem, ListItemPrefix } from '@material-tailwind/react'
import { HomeIcon, BuildingOffice2Icon, Cog6ToothIcon, ClockIcon } from '@heroicons/react/24/outline'
const Item = ({ to, icon: Icon, children }) => (
  <NavLink to={to} className={({isActive}) => (isActive ? 'text-white' : 'text-blue-gray-700')}>
    {({ isActive }) => (
      <ListItem className={isActive ? 'bg-gray-900 text-white' : ''}>
        <ListItemPrefix><Icon className="h-5 w-5" /></ListItemPrefix>
        {children}
      </ListItem>
    )}
  </NavLink>
)
export default function Sidebar() {
  return (
    <Card className="h-screen w-64 rounded-none shadow-none bg-white dark:bg-blue-gray-800 text-blue-gray-900 dark:text-blue-gray-100">
      <div className="p-4 border-b border-blue-gray-50 dark:border-blue-gray-700">
        <Typography variant="h6">Lead Gen Pro</Typography>
      </div>
      <List>
        <Item to="/dashboard" icon={HomeIcon}>Dashboard</Item>
        <Item to="/companies" icon={BuildingOffice2Icon}>Companies</Item>
        <Item to="/activity" icon={ClockIcon}>Activity</Item>
        <Item to="/settings" icon={Cog6ToothIcon}>Settings</Item>
        <Item to="/leadgen" icon={HomeIcon}>LeadGen (legacy)</Item>
      </List>
    </Card>
  )
}
