import React from 'react'
import { AppBar, Box, Toolbar, Typography } from '@mui/material'

const Header = () => {
  return (
    <box>
        <AppBar position='static'>
            <toolbar variant='dense'>
                <Typography>
                    Airbnb
                </Typography>
            </toolbar>
        </AppBar>
    </box>
  )
}

export default Header
