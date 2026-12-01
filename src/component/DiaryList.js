import { useEffect, useState } from "react";
import Button from "./Button";
import "./DiaryList.css"
import { Navigate, useNavigate } from "react-router-dom";
import DiaryItem from "./DiaryItem";

const sortOptionList = [
    {value: "latest", name: "최신순"},
    {value: "oldest", name: "오래된 순"}
]

function DiaryList({data}) { //일기 리스트를 만드는 컴포넌트
    const[sortType, setSortType] = useState("latest"); //일기들의 정렬 타입을 state로 선언
    const navigate = useNavigate();
    const[sortedData, setSortedData] = useState([]);

    useEffect(() => {
        function compare(a, b) { //a,b: 일기 객체
            if(sortType === "latest") {
                return Number(b.date) - Number(a.date); //내림차순 정렬
            } else {
                return Number(a.date) - Number(b.date); //오름차순 정렬
            }
        }
        const copyList = JSON.parse(JSON.stringify(data)); //일기 배열과 같은 배열을 복사한 복사본 생성 -> 원본 보호
        copyList.sort(compare);
        setSortedData(copyList);
    },[data, sortType]);

    //정렬 옵션 선택창에서 메뉴를 변경했을 때 실행되는 이벤트 핸들러
    function onChangeSortType(e) {
        setSortType(e.target.value);
    }
    //새 일기 쓰기 버튼을 클릭 시 실행되는 이벤트 핸들러
    function onClickNew() {
        navigate("/new");
    }

    return(
        <div className="DiaryList">
            <div className="menu_wrapper">
                <div className="left_col">
                    <select onChange={onChangeSortType} value={sortType}>
                        {sortOptionList.map((item, idx) => (
                            <option key={idx} value={item.value}>{item.name}</option>
                        )
                        )}
                    </select>
                </div>
                <div className="right_col">
                    <Button type={"positive"} text={"새 일기 쓰기"} onClick={onClickNew} />
                </div>
            </div>
            <div className="list_wrapper">
                {sortedData.map((item) => (
                    <DiaryItem key={item.id} {...item} />
                ))}
            </div>
        </div>
    );
}

export default DiaryList;