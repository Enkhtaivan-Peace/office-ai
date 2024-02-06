import React from 'react'
import SiteNavbar from '../siteNavbar/SiteNavbar'
import Link from 'next/link'
import Flex from 'components/ui/containers/flex/Flex'
import HamburgerSite from 'components/ui/button/HamburgerSite'

function SiteHeader() {
    return (
        <header className="bg-blackSoft">
            <Flex className="h-[80px] items-center justify-between px-80">
                <Link href={'/'}>
                    <h3>OFFICE AI</h3>
                </Link>
                <SiteNavbar />
                <HamburgerSite />
            </Flex>
        </header>
    )
}

export default SiteHeader
