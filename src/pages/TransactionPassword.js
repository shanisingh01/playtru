import React from "react";
import { useDispatch, useSelector } from "react-redux";

export default function TransactionPassword() {
  const userData = useSelector((state) => state.account.userData);
  const dispatch = useDispatch();
  return (
<>
    <div className="modal-content">
      <div className="modal-header">
        <button type="button" data-dismiss="modal" className="close">
          <i className="fa fa-times" />
        </button>
      </div>
      <div className="modal-body">
        <div className="userBookContainer">
          <div className="cp-success-box">
            <div className="text-center container">
              <h1>
                <span className="text-success">
                  Success! Your password has been updated successfully.
                </span>
              </h1>
              <h1>
                {" "}
                Your transaction password is{" "}
                <span className="text-info token-box">
                  {userData?.transactionPassword}
                </span>
                .{" "}
              </h1>
              <h2>
                {" "}
                Please remember this transaction password, from now on all
                transcation of the website can be done only with this password
                and keep one thing in mind, do not share this password with
                anyone.{" "}
              </h2>
              <h2 className="mt-3 text-dark">
                Thank you, Team {window.location.hostname}
              </h2>
              <div className="font-hindi">
                <h1 className="mt-5">
                  <span className="text-success">
                    Success! आपका पासवर्ड बदला जा चुका है।
                  </span>
                </h1>
                <h1>
                  {" "}
                  आपका लेनदेन पासवर्ड <span className="text-info token-box" />{" "}
                  है।{" "}
                </h1>
                <h2>
                  {" "}
                  कृपया इस लेन-देन के पासवर्ड को याद रखें, अब से वेबसाइट के सभी
                  हस्तांतरण केवल इस पासवर्ड से किए जा सकते हैं और एक बात का
                  ध्यान रखें, इस पासवर्ड को किसी के साथ साझा न करें।{" "}
                </h2>
                <h2 className="mt-3 text-dark">
                  धन्यवाद, टीम {window.location.hostname}
                </h2>
              </div>
              <a
                onClick={() => {
                  localStorage.clear();
                  window.location.href = "/";
                  dispatch({
                    type: "accountData/logOut",
                    payload: {},
                  });
                }}
                data-dismiss="modal"
                className="btn btn-dark btn-lg mt-5 router-link-active"
                style={{ minWidth: 200 }}
              >
                <i className="fas fa-arrow-left mr-3" />
                Back
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
</>
  );
}
