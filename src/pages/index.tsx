import { SmallWrapper } from 'components/ui/containers/Wrapper'
import Flex from 'components/ui/containers/flex/Flex'
import tw from 'tailwind-styled-components'
export default function Home() {
    return (
        <Flex className="flex-col md:flex-row w-full">
            <Aside>
                <Flex className="flex-col gap-20 mr-40">
                    <button>+ 새 채팅 시작</button>
                    <h5 className="border-b">목록</h5>
                </Flex>
                <ul className="floating-scrollbar max-h-[65vh] overflow-x-hidden pr-20">
                    <li>
                        <h6>list 1</h6>
                    </li>
                    <li>
                        <h6>list 2</h6>
                    </li>
                    <li>
                        <h6>list 3</h6>
                    </li>
                    <li>
                        <h6>list 4</h6>
                    </li>
                    <li>
                        <h6>list 5</h6>
                    </li>
                    <li>
                        <h6>list 6</h6>
                    </li>
                    <li>
                        <h6>list 7</h6>
                    </li>
                    <li>
                        <h6>list 8</h6>
                    </li>
                    <li>
                        <h6>list 9</h6>
                    </li>
                    <li>
                        <h6>list 10</h6>
                    </li>
                    <li>
                        <h6>list 10</h6>
                    </li>
                    <li>
                        <h6>list 10</h6>
                    </li>
                    <li>
                        <h6>list 10</h6>
                    </li>
                    <li>
                        <h6>list 10</h6>
                    </li>
                    <li>
                        <h6>list 10</h6>
                    </li>
                    <li>
                        <h6>list 10</h6>
                    </li>
                    <li>
                        <h6>list 10</h6>
                    </li>
                    <li>
                        <h6>list 10</h6>
                    </li>
                    <li>
                        <h6>list 10</h6>
                    </li>
                    <li>
                        <h6>list 10</h6>
                    </li>
                    <li>
                        <h6>list 10</h6>
                    </li>
                    <li>
                        <h6>list 10</h6>
                    </li>
                    <li>
                        <h6>list 10</h6>
                    </li>
                    <li>
                        <h6>list 10</h6>
                    </li>
                    <li>
                        <h6>list 10</h6>
                    </li>
                    <li>
                        <h6>list 10</h6>
                    </li>
                    <li>
                        <h6>list 10</h6>
                    </li>
                    <li>
                        <h6>list 10</h6>
                    </li>
                    <li>
                        <h6>list 10</h6>
                    </li>
                    <li>
                        <h6>list 10</h6>
                    </li>
                    <li>
                        <h6>list 10</h6>
                    </li>
                    <li>
                        <h6>list 10</h6>
                    </li>
                    <li>
                        <h6>list 10</h6>
                    </li>
                    <li>
                        <h6>list 10</h6>
                    </li>
                    <li>
                        <h6>list 10</h6>
                    </li>
                    <li>
                        <h6>list 10</h6>
                    </li>
                </ul>
                <div className="mr-40">
                    <button>설정</button>
                </div>
            </Aside>
            <section className="basis-4/5 p-20">
                <SmallWrapper className="h-full">
                    <Flex className="flex-col w-full h-full justify-between">
                        <Flex className="w-full gap-20">
                            <button>GPT-3.5</button>
                            <button>GPT-4</button>
                        </Flex>
                        <Flex className="flex-col">
                            <p>message 1</p>
                            <p>message 1</p>
                            <p>message 1</p>
                            <p>message 1</p>
                            <p>message 1</p>
                            <p>message 1</p>
                        </Flex>
                        <Flex>
                            <h3>chat input section</h3>
                        </Flex>
                    </Flex>
                </SmallWrapper>
            </section>
        </Flex>
    )
}

export const Aside = tw.aside`
    basis-1/5 
    border-r 
    py-20 
    pl-40 
    flex
    flex-col
    gap-20
`
