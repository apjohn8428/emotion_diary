import { useState } from 'react';
import './Editor.css';
import { emotionList, getFormattedDate } from '../util';
import Button from './Button';
import { useNavigate } from 'react-router-dom';

function Editor({onSubmit}) {
    const navigate = useNavigate();

    //일기 객체
    const[state, setState] = useState(
        {
            date: getFormattedDate(new Date()),
            emotionId: 3,
            content: ""
        }
    ); 

    //날짜 변경 이벤트 핸들러
    function handleChangeDate(e) { 
        setState(
            {
                ...state,
                date: e.target.value
            }
        );
    }
    //일기 내용 작성 이벤트 핸들러
    function handleChageComtent(e) {
        setState(
            {
                ...setState,
                content: e.target.value
            }
        );
    }
    //작성 버튼 클릭 이벤트 핸들러 -> 만들어진 객체(state) 제출
    function handleSubmit() {
        onSubmit(state);
    }
    //취소 버튼 클릭 이벤트 핸들러
    function handleOnGoBack() {
        navigate(-1);
    }

    return(
        <div className='Editor'>
            <div className='editor_section'>
                <h4>오늘의 날짜</h4>
                <div className='input_wrapper'>
                    <input type='date' value={state.date} onChange={handleChangeDate} />
                </div>
            </div>
            <div className='editor_section'>
                <h4>오늘의 감정</h4>
                <div className='input_wrapper emotion_list_wrapper'>
                    {emotionList.map((item) => (
                        <img key={item.id} alt={`emotion${item.id}`} src={item.img} />
                    )
                    )}
                </div>
            </div>
            <div className='editor_section'>
                <h4>오늘의 일기 쓰기</h4>
                <div className='input_wrapper'>
                    <textarea placeholder='오늘은 어땠나요' value={state.content} onChange={handleChageComtent} />
                </div>
            </div>
            <div className='editor_section bottom_section'>
                <Button text={"취소하기"} onClick={handleOnGoBack} />
                <Button text={"등록하기"} type={"positive"} onClick={handleSubmit} />
            </div>
        </div>
    );
}

export default Editor;