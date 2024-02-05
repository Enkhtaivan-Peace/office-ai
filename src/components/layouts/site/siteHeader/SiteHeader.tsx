import React from 'react'
import SiteNavbar from '../siteNavbar/SiteNavbar'
import Image from 'next/image'
import Link from 'next/link'
import Flex from 'components/ui/containers/flex/Flex'
import HamburgerSite from 'components/ui/button/HamburgerSite'

function SiteHeader() {
    return (
        <header className="bg-blackSoft">
            <Flex className="h-[80px] items-center justify-between px-80">
                <Link href={'/'}>
                    <Image src={'/images/icons/logo.svg'} alt="" width={163} height={64} />
                </Link>
                <SiteNavbar />
                <HamburgerSite />
            </Flex>
        </header>
    )
}

export default SiteHeader
