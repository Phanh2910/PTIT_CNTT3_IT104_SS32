// import React from 'react'
// import { useDispatch, useSelector } from 'react-redux';


// type User = {
//     id: number,
//     name: string
// };

// type RootState = {
//     user: User[];
// };

// export default function Students() {
//     const dispatch = useDispatch();
//     const result = useSelector((state: RootState) => {
//         console.log("student", state);
//         return state.user;
//     });

//     return (
//         <div>
//             <input type="text" />
//             <h2>Danh sách sinh viên</h2>
//             tên sinh viên: {result.map((item: any, index: any) => {
//                 return <li key={item.id}>{item.name}</li>
//             })}
//         </div>
//     );
// }
