import { useParams } from "react-router-dom";

function Diary() {
    const {id} = useParams(); //useParams 선언 -> 객체 형대의 id 값 저장

    return(
        <div>
            Diary 페이지 입니다
            <h2>{id}번 일기</h2>
        </div>
    );
}

export default Diary;