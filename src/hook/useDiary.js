//커스텀 훅: 사용자가 정의한 훅
//id로 일기를 불러오고 없다면 경고창을 띄운 후 Home으로 돌려보내는 기능

import { useContext, useEffect, useState } from "react";
import { DiaryStateContext } from "../App";
import { useNavigate } from "react-router-dom";

function useDiary(id) {
    const data = useContext(DiaryStateContext); //모든 일기 리스트 가져오기
    const navigate = useNavigate();
    const [diary, setDiary] = useState();

    useEffect(() => {
        const matchDiary = data.find((item) => (
            String(item.id) === String(id) //사용자가 클릭한 일기 가져오기
        ));

        if(matchDiary) { //참 -> 사용자가 클릭한 일기 존재
            setDiary(matchDiary);
        } else {
            alert("선택하신 일기가 존재하지 않습니다");
            navigate("/",{replace:true});
        }

    },[id, data]);

    return diary;
}

export default useDiary;