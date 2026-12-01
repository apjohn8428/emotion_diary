import { useNavigate, useParams } from "react-router-dom";
import useDiary from "../hook/useDiary";
import Header from "../component/Header";
import Button from "../component/Button";
import { useContext } from "react";
import { DiaryDispatchContex } from "../App";
import Editor from "../component/Editor";

function Edit() {
    const {id} = useParams(); //수정하려는 글의 id
    const data = useDiary(id); //id를 인수로 입력 시 해당 객체를 반환
    const navigate = useNavigate();
    const {onUpdate, onDelete} = useContext(DiaryDispatchContex);

    //삭제 버튼 이벤트 핸들러
    function onClickDelete() {
        if(window.confirm("일기를 삭제하면 다시 복구되지 않습니다")) {  //window.confirm -> 확인창        
            onDelete(id);
            navigate("/",{replace:true});
        }
    }

    function goBack() {
        navigate(-1);
    }
    function onSubmit(data) {
        if(window.confirm("일기를 수정할까요")) {
            onUpdate(data.id, data.date, data.content, data.emotionId);
            navigate("/",{replace:true});
        }
    }

    if(data) {
        return(
            <div>
                <Header title={"일기 수정하기"} 
                leftChild={<Button text={"◀ 뒤로 가기"} onClick={goBack} /> }
                rightChild={<Button text={"삭제하기"} type={"negative"} onClick={onClickDelete} /> } />
                <Editor initData={data} onSubmit={onSubmit} />
            </div>
        );
    } else {
        return <div>일기를 불러오고 있습니다</div>
    }

}

export default Edit;