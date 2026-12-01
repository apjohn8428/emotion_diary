import { replace, useNavigate } from "react-router-dom";
import Button from "../component/Button";
import Header from "../component/Header";
import Editor from "../component/Editor";
import { useContext } from "react";
import { DiaryDispatchContex } from "../App";

function News() {
    const navigate = useNavigate();
    const { onCreate } = useContext(DiaryDispatchContex);

    function goBack() {
        navigate(-1);
    }
    //onCreate에 state를 싣고 호출
    function onSubmit(data) {
        onCreate(data.date, data.content, data.emotionId);
        navigate("/", {replace:true}); //replace:true -> 뒤로 가기 방지
    }

    return(
        <div>
            <Header title={"새 일기 쓰기"}
            leftChild={<Button text={"◀ 뒤로 가기"} onClick={goBack} />} />
            <Editor onSubmit={onSubmit} />
        </div>
    );
}

export default News;