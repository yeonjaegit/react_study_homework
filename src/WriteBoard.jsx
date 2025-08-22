import { useState } from "react";
import axiosInstance from "./axiosInstance";

const WriteBoard = ({ userInfo }) => {
const [board, setBoard] = useState({
  title: '',
  content: '',
  writer: { username : userInfo.username }
})

const onChangeHandler = (e) => {
  setBoard({
    ...board,
    [e.target.name] : e.target.value
  })
}
  return(
    <div>
      제목 : <input type="text" onChange={onChangeHandler}/> <br />
      내용 : <textarea onChange={onChangeHandler}/> <br />
      <button onClick={() => {
        axiosInstance.post("/board", board)
      }}>글 등록</button>
    </div>
  )

}

export default WriteBoard;