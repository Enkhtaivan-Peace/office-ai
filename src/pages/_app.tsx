import Drawer from 'common/drawer/Drawer'
import { DrawerProvider } from 'common/drawer/useDrawerCtx'
import { SiteGlobalProvider } from 'common/global/useSiteGlobalCtx'
import { GlobalPopupProvider } from 'common/popup/globalPopups/useGlobalPopupCtx'
import SiteLayout from 'components/layouts/site/SiteLayout'
import GlobalLoading from 'components/ui/loader/GlobalLoading'
import type { AppProps } from 'next/app'
import 'styles/globals.css'

export default function App({ Component, pageProps }: AppProps) {
    return (
        <SiteGlobalProvider>
            <GlobalPopupProvider>
                <GlobalLoading />
                <DrawerProvider>
                    <Drawer />
                    <SiteLayout>
                        <Component {...pageProps} />
                    </SiteLayout>
                </DrawerProvider>
            </GlobalPopupProvider>
        </SiteGlobalProvider>
    )
}
