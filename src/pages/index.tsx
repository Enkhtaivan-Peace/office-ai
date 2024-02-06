import { OutlineBtn, RoundBtnTw } from 'components/ui/button/Button'
import { MediumWrapper } from 'components/ui/containers/Wrapper'
import Flex from 'components/ui/containers/flex/Flex'
import InputText from 'components/ui/form/elements/input/InputText'
import ChatMessages from 'features/chat/message/ChatMessages'
import ChatThreadList from 'features/chat/ChatThreadList'
import tw from 'tailwind-styled-components'
export default function Home() {
    return (
        <Flex className="flex-col md:flex-row w-full">
            <Aside>
                <Flex className="flex-col gap-20 mr-40">
                    <button>+ 새 채팅 시작</button>
                    <h5 className="border-b">목록</h5>
                </Flex>
                <ChatThreadList />
                <div className="mr-40">
                    <button>설정</button>
                </div>
            </Aside>
            <section className="basis-4/5 p-40 md:p-20">
                <MediumWrapper className="h-full">
                    <Flex className="flex-col gap-40 w-full h-full justify-between pt-40 md:pt-0 border-t md:border-t-0">
                        <Flex className="w-full gap-20 flex-col md:flex-row">
                            <button>GPT-3.5</button>
                            <button>GPT-4</button>
                        </Flex>
                        <Flex className="flex-col pt-40 min-h-[60vh] bg-white p-40">
                            <ChatMessages />
                        </Flex>
                        <Flex className="flex-col gap-20">
                            <Flex className="w-full justify-end">
                                <Flex className=" gap-20">
                                    <Flex className=" gap-10 min-w-283 items-center">
                                        <OutlineBtn className=" py-2 rounded-3xl" onClick={() => {}}>
                                            <span className=" text-14">번역 후 질문</span>
                                        </OutlineBtn>
                                        <div>
                                            <RoundBtnTw onClick={() => {}}>?</RoundBtnTw>
                                        </div>
                                    </Flex>
                                    <Flex className=" gap-10 min-w-283 items-center">
                                        <OutlineBtn className=" py-2 rounded-3xl" onClick={() => {}}>
                                            <span className=" text-14">답변 참고하기</span>
                                        </OutlineBtn>
                                        <div>
                                            <RoundBtnTw onClick={() => {}}>?</RoundBtnTw>
                                        </div>
                                    </Flex>
                                </Flex>
                            </Flex>
                            <Flex>
                                <InputText onChange={() => {}} name="message" placeholder="메시지를 입력하세요." />
                            </Flex>
                        </Flex>
                    </Flex>
                </MediumWrapper>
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
