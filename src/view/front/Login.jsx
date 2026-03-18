import { useState } from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import { useNavigate, useOutletContext } from "react-router-dom";

const url = "https://ec-course-api.hexschool.io/v2";
const apiPATH = "yuchen";

function Login() {
  const navigate = useNavigate();
  const { setIsAuth, getData } = useOutletContext();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    mode: "onChange",
    defaultValues: {
      username: "",
      password: "",
    },
  });

  // const handleInputChange = (e) => {
  //   const { name, value } = e.target;
  //   setFormData((pre) => ({ ...pre, [name]: value }));
  // };

  const onSubmit = async (formData) => {
    // e.preventDefault();

    try {
      const res = await axios.post(`${url}/admin/signin`, formData);
      const { token, expired } = res.data;
      console.log("送出的資料：", formData);
      console.log("打的 API：", `${url}/admin/signin`);

      document.cookie = `hexToken=${token}; expires=${new Date(expired)};`;
      axios.defaults.headers.common["Authorization"] = token;
      setIsAuth(true);
      getData();
      navigate("/admin/product");
    } catch (err) {
      console.log("完整錯誤:", err.response);
      alert("登入失敗: " + (err.response?.data?.message || "請檢查帳號密碼"));
      setIsAuth(false);
    }
  };

  return (
    <div className="container login">
      <div className="row justify-content-center">
        <h1 className="h3 mb-3 font-weight-normal">請先登入</h1>
        <div className="col-12">
          <form
            id="form"
            className="form-signin"
            onSubmit={handleSubmit(onSubmit)}
          >
            {/* Email 欄位 */}
            <div className="form-floating mb-3">
              <input
                type="email"
                className={`form-control ${errors.username ? "is-invalid" : ""}`}
                id="username" // 建議加上 id 對應 label
                placeholder="name@example.com"
                {...register("username", {
                  required: "請輸入 Email",
                  pattern: {
                    value: /^\S+@\S+$/i,
                    message: "Email 格式不正確",
                  },
                })}
                autoFocus
              />
              <label htmlFor="username">Email address</label>
              {errors.username && (
                <div className="text-danger">{errors.username.message}</div>
              )}
            </div>

            {/* Password 欄位 */}
            <div className="form-floating mb-3">
              <input
                type="password"
                className={`form-control ${errors.password ? "is-invalid" : ""}`}
                id="password"
                placeholder="Password"
                {...register("password", {
                  required: "請輸入密碼",
                  minLength: {
                    value: 6,
                    message: "密碼長度至少需 6 碼",
                  },
                })}
              />
              <label htmlFor="password">Password</label>
              {errors.password && (
                <div className="text-danger">{errors.password.message}</div>
              )}
            </div>

            <button className="btn btn-lg btn-primary w-100 mt-3" type="submit">
              登入
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;
