import "./EmotionItem.css";

function EmotionItem({id, img, name, onClick, isSelected}) { //감정 그림 컴포넌트

    const handleOnClick = () => {
        onClick(id);
    }

    return(
        <div className={["EmotionItem", isSelected ? `EmotionItem_on_${id}` : `EmotionItem_off`].join(" ")} onClick={handleOnClick}>
            <img alt={`emotion${id}`} src={img} />
            <span>{name}</span>
        </div>
    );
}

export default EmotionItem;