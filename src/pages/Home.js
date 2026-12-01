import { useContext, useEffect, useState } from "react";
import Button from "../component/Button";
import Editor from "../component/Editor";
import Header from "../component/Header";
import { DiaryStateContext } from "../App";
import { getMonthRangeByDate } from "../util";
import DiaryList from "../component/DiaryList";

function Home() {
    const[pivotDate, setPivotDate] = useState(new Date());
    const data = useContext(DiaryStateContext); //해당 context에서 전달받은 data 가져오기 -> 일기 리스트
    const[filteredData, setFilteredData] = useState([]); //필터링한 일기를 저장할 state 선언

    useEffect(() => {
        if(data.length >= 1) {
            const {beginTimeStamp, endTimeStamp} = getMonthRangeByDate(pivotDate);
            setFilteredData(
                data.filter((item) =>
                beginTimeStamp <= item.date && item.date <= endTimeStamp)
            );
        } else {
            setFilteredData([]); //출력할 리스트가 없으므로 빈 배열로 세팅
        }
    },[data, pivotDate])

    //오른쪽 버튼 클릭 시 다음 달 표시 이벤트 핸들러
    function onIncreaseMonth() {
        setPivotDate(
            new Date(pivotDate.getFullYear(),pivotDate.getMonth() + 1)
        );
    }
    //왼쪽 버튼 클릭 시 지난 달 표시 이벤트 핸들러
    function onDecreaseMonth() {
        setPivotDate(
            new Date(pivotDate.getFullYear(),pivotDate.getMonth() - 1)
        );
    }

    return(
        <div>
            <Header title={`${pivotDate.getFullYear()}년 ${pivotDate.getMonth()+1}월`} 
            leftChild={<Button text={"◀"} onClick={onDecreaseMonth} />} 
            rightChild={<Button text={"▶"} onClick={onIncreaseMonth} />} />
            <DiaryList data={filteredData}/>
        </div>
    );
}

export default Home;