import Button from "../component/Button";
import Editor from "../component/Editor";
import Header from "../component/Header";

function Home() {
    return(
        <div>
            <Header title={"Home"} 
            leftChild={<Button text={"버튼테스트"} onClick={() => {alert("안녕")}} type={"positive"} />} 
            rightChild={<Button text={"버튼테스트"} onClick={() => {alert("안녕")}} type={"negative"} />} />
            <Editor initData=
                {{
                    date: new Date().getTime(),
                    emotionId: 1,
                    content: "이전에 작성한 일기의 내용입니다"
                }} onSubmot={() => alert("작성완료")} />
        </div>
    );
}

export default Home;