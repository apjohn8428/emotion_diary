import Button from "../component/Button";
import Editor from "../component/Editor";
import Header from "../component/Header";

function Home() {
    return(
        <div>
            <Header title={"Home"} 
            leftChild={<Button text={"버튼테스트"} onClick={() => {alert("안녕")}} type={"positive"} />} 
            rightChild={<Button text={"버튼테스트"} onClick={() => {alert("안녕")}} type={"negative"} />} />
            <Editor />
        </div>
    );
}

export default Home;