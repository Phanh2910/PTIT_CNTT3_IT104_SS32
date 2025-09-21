// import React from 'react'
// import { useDispatch, useSelector } from 'react-redux'

// interface RootState {
//     counter: {
//         counter: number;
//     };
// }

// export default function Counter() {
//     const dispatch = useDispatch();
//     const result = useSelector((data: RootState) => data);
//     const increase = () => {
//         dispatch({
//             type: "INCREMENT",
//             payload: 5
//         });
//     };
//     const decrease = () => {
//         dispatch({
//             type: "DECREMENT",
//             payload: 5
//         });
//     };
//     return (
//         <div>
//             giá trị biến đếm counter: {result.counter.counter}
//             <button onClick={increase}>Tăng</button>
//             <button onClick={decrease}>Giảm</button>
//         </div>
//     );
// }
