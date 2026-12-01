import { useNavigate, useParams } from "react-router-dom";
import Header from "../component/Header";
import Button from "../component/Button";
import useDiary from "../hook/useDiary";
import { getFormattedDate } from "../util";
import Viewer from "../component/Viewer";

function Diary() {
    const {id} = useParams(); //상세 내용을 보려는 객체의 id값
    const data = useDiary(id);
    const navigate = useNavigate();
    
    //뒤로가기 이벤트 핸들러
    function goBack() {
        navigate(-1);
    }
    //수정화면 이동 이벤트 핸들러
    function goEdit() {
        navigate(`/edit/${id}`);
    }

    if(data) { //data 존재 확인 -> 있으면 내용 호출, 없으면 경고창 출력 후 Home 이동
        const {date, emotionId, content} = data;
        const title = `${getFormattedDate(new Date(Number(date)))} 기록`;
        return(
            <div>
                <Header title={title} 
                    leftChild={<Button text={"◀ 뒤로가기"} onClick={goBack} />}
                    rightChild={<Button text={"수정하기"} onClick={goEdit} />} />
                <Viewer emotionId={emotionId} content={content} />
            </div>
        );
    } else {
        return <div>일기를 불러오는 중입니다</div>;
    }

}

export default Diary;