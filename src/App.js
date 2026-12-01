import { Link, Route, Routes } from 'react-router-dom';
import './App.css';
import Home from './pages/Home';
import News from './pages/New';
import Diary from './pages/Diary';
import Edit from './pages/Edit';
import { useEffect, useReducer, useRef, useState } from 'react';

function reducer(state, action) { //state -> 일기 list
  switch(action.type) {
    case "CREATE":
      return [action.data, ...state] //기존 일기 리스트에 새 일기 객체를 맨 앞에 추가
    case "UPDATE":
      return state.map((item) => 
        state.id === action.data.id ? {...action.data} : item
      ); //수정한 일기 객체가 포함된 일기 list 반환
    case "DELETE":
      return state.filter((item) => 
        item.id !== action.targetId 
      );
    case "INIT":
      return action.data;
    default:
      return state;
  }
}

const mockData = [
    {
      id: "mock1",
      date: new Date().getTime(),
      content: "mock1",
      emotionId: 1
    },
    {
      id: "mock2",
      date: new Date().getTime(),
      content: "mock2",
      emotionId: 2
    },
    {
      id: "mock3",
      date: new Date().getTime(),
      content: "mock3",
      emotionId: 3
    }
  ];

function App() {
  const[data, dispatch] = useReducer(reducer,[]);
  const idRef = useRef(0); //일기의 id값
  const[isDataLoaded, setIsDataLoaded] = useState(false);

  //mount 시 mock 데이터로 초기화
  useEffect(() => {
    dispatch({
      type: "INIT",
      data: mockData
    });
    setIsDataLoaded(true);
  },[]);
  //새 일기 생성 함수
  function onCreate(date, content, emotionId) {
    dispatch({
      type: "CREATE",
      data: {
        id:idRef.current,
        content,
        emotionId,
        date:new Date().getTime(),
      }
    });
    id.idRef.current = idRef.current + 1; //일기 작성 후 id값 1 증가
  }
  //기존 일기 수정 함수
  function onUpdate(targetId, date, content, emotionId) {
    dispatch({
      type: "UPDATE",
      data: {
        id:targetId, //수정하고자 하는 일기의 id값
        content,
        emotionId,
        date:new Date(date).getTime() //수정하는 시간
      }
    });
  }
  //기존 일기 삭제 함수
  function onDelete(targetId) {
    dispatch({
      type: "DELETE",
      data: {
        targetId
      }
    });
  }

  if(isDataLoaded) {
    return <div>데이터를 불러오는 중입니다</div>
  } else {
    return (
    <div className="App">
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/new' element={<News />} />
        <Route path='/diary/:id' element={<Diary />} /> 
        <Route path='/edit' element={<Edit />} />
      </Routes>
      <div>
        <Link to={'/'}>홈으로 가기</Link> <br />
        <Link to={'/new'}>새 일기 쓰기</Link> <br />
        <Link to={'/diary'}>일기 내용 보기</Link> <br /> 
        <Link to={'/edit'}>일기 수정하기</Link> 
      </div>
    </div>
  );
  }

}

export default App;
