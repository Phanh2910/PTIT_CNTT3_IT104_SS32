import React from 'react'
import Profile from './components/b1/Profile'

export default function App() {
  /* 
  1. npm i react-redux redux
  2. tạo các hàm reducer
  3. tạo root reducer
  4. tạo kho ứng dụng: const store = createStore(rootReducer);
  5. cung cấp cho ứng dụng dùng: <Provider store={store}>
  6. muốn lấy dữ liệu trong kho dữ liệu redux => dùng useSelector
  7. muốn cập nhật state mới thì phải truyền action lên các hàm reducer để xử lý => dùng useDispatch
  const dispatch = useDispatch();
  dispatch{
  type: "INCREASE",

  }
  */
  return (
    <div>
      {/* <Counter /> */}
      <Profile />
    </div>
  )
}
