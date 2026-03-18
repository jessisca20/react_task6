import { Outlet, Link } from "react-router-dom";
import { useState } from "react";

function AdminLayout() {
  // 1. 在這裡定義狀態
  const [isAuth, setIsAuth] = useState(false);

  // 2. 定義取得資料的函式 (如果各頁面有共用的資料需求)
  const getData = () => {
    console.log("重新整理全域資料...");
    // 這裡可以放共用的 API 呼叫
  };

  return (
    <>
      <header>
        <nav className="mt-5 mb-5">
          <Link className="h4 mt-5 mx-2" to="admin/product">
            後台產品列表
          </Link>
          <Link className="h4 mt-5 mx-2" to="admin/order">
            後台訂單列表
          </Link>
        </nav>
      </header>

      <main>
        {/* 3. 關鍵修正：透過 context 傳送變數與函式 */}
        <Outlet context={{ isAuth, setIsAuth, getData }} />
      </main>

      <footer className="mt-5 text-center">
        <p>© 2025 我的網站</p>
      </footer>
    </>
  );
}

export default AdminLayout;
