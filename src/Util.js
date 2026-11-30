import emotion1 from './img/emotion1.png'
import emotion2 from './img/emotion1.png'
import emotion3 from './img/emotion1.png'
import emotion4 from './img/emotion1.png'
import emotion5 from './img/emotion1.png'

export function getEmotionImgById(emotionId) {
    const targetEmotionId = String(emotionId); //숫자로 들어올 때 문자열로 변환

    switch(targetEmotionId) { //감정 반환 함수
        case "1":
            return emotion1;
        case "2":
            return emotion2;
        case "3":
            return emotion3;
        case "4":
            return emotion4;
        case "5":
            return emotion5;
        default:
            return null;
    }
}