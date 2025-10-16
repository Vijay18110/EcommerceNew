import React from "react";
import logoimg from "../../../../../../assets/img/logo.png";
import Errorimg from "../../../../../../assets/img/invalidlogo.png";
const InvalidReferalCode = () => {
  return (
    <>
      <div>
        <div className="registration">
          <main className="main">

            <div className="logo-top">
              {/* <a href="#" className="logo">
                <img src={logoimg} alt="" />
              </a> */}
            </div>
            <div className="associate-main associate-by-ref">
              <div className="associate-box">
                <div className="associate-from">
                  <h2 className=" text-center mt-5">Invalid Referral Link!</h2>
                  <div className="invalid-referal">
                    <div className="col-lg-12 text-center mt-5">
                      <img style={{ width: "30%" }} className=" img-thumbnail img-fluid" src={Errorimg} alt="" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </>
  );
};

export default InvalidReferalCode;
