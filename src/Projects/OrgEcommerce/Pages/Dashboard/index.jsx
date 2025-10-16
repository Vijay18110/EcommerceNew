
import Business from "./Business"
import Commision from "./Commision"
import Rank from "./Rank"
import SliderBanner from "./Slider"
import UpdatedNews from "./UpdatedNews"
import hiImg from "../../../../assets/img/hi.svg"
import GreetingsComponet from "../../../../CommonComponets/GreetingsComponet/GreetingsComponet"
import { useNavigate } from "react-router-dom"
import useApiRequest from "../../../../Hooks/apiReq"
import React, { useEffect } from "react"
import { toast } from "react-toastify"
import ApiEncryptDecrypt from "../../../../Utils/Encryption"
import { FaAddressCard } from "react-icons/fa"
import Buttonbox from "../../../../Shared/ButtonBox/Buttonbox"
import { BsMicrosoftTeams } from "react-icons/bs"
import { useSelector } from "react-redux"
const DashboardOrg = () => {
   const loggedInUser = JSON.parse(sessionStorage.getItem("loggedInUser"));
   const { error, loading, recallRequest, response, sendApiRequest } = useApiRequest()
   const [data, setData] = React.useState([])
   const navigate = useNavigate()
   const getUpdatedNewslist = () => {
      const loggedUser = JSON.parse(sessionStorage.getItem("loggedInUser"))
      const payload = {
         AutoId: loggedUser?.AutoID,
         DeviceType: "Web",
         AppVersion: loggedUser?.AppVersion,
         LoginToken: loggedUser?.LoginToken,
      }
      sendApiRequest("POST", "/GetNewsList", payload, {
         onSuccess: (res) => {
            setData(res?.Response?.NewsListData)
            console.log(res)
         },
         onStatus3: () => {
            navigate("/login")
         }
      })
   }
   useEffect(() => {
      getUpdatedNewslist()
   }, [])
   const Key = import.meta.env.VITE_Encryption_Decryption_Key
   const loggeduserdata = JSON.parse(sessionStorage.getItem("loggedInUser"))
   const handleCustomerCopyLink = async () => {
      const key = await ApiEncryptDecrypt.encryptString(Key, loggeduserdata?.AssociateCode)
      let link = `https://customer.ravgroup.org/customer-registration?id=${key}`
      navigator.clipboard.writeText(link)
      toast.success("Link Copied Successfully");
   }
   const handleAssociateCopyLink = async () => {
      const loggeduserdata = JSON.parse(sessionStorage.getItem("loggedInUser"))
      const key = await ApiEncryptDecrypt.encryptString(Key, loggeduserdata?.AssociateCode)
      let link = `https://cp.tantrash.com/add-associate-by-referal?id=${key}`
      navigator.clipboard.writeText(link)
      toast.success("Link Copied Successfully");
   }
   return (
      <main class="main" id="top">
         <div class="content">
            <div class="row">
               <div class="col-lg-12">
                  <marquee behavior="scroll" direction="left"
                     onmouseover="this.stop()"
                  >
                     <ul className="d d-flex gap-5">
                        {
                           data?.map((item, index) => (
                              <li className="  fw-bold" key={index}>{item?.News}</li>
                           ))
                        }
                     </ul>
                  </marquee>
               </div>
            </div>
            <div className="row mb-2">
               <div className="col-md-6 col-12  ">
                  <div className='nav-searchinputs'>
                     <img src={hiImg} alt="" />
                     <span>Hi , {loggedInUser?.DisplayName}(<strong className=" fw-bold">{loggedInUser?.AssociateCode}</strong>)</span>
                     <GreetingsComponet />
                  </div>
               </div>
               <div className="col-md-6 col-12  ">
                  <div className="d-flex w-100 justify-content-lg-end  ">
                     <a className="me-2" title="Here's your Associate Referral Link.">
                        <Buttonbox text={"Copy Link"} removeIcon={<BsMicrosoftTeams />} handleClick={handleAssociateCopyLink} className="mx-2 w-100 btn btn-secondary rounded-pill"> </Buttonbox>
                     </a>
                     {/* <a title="Here's your Customer Referral Link." >
                        <Buttonbox text={"Copy Link"} removeIcon={<FaAddressCard />} handleClick={handleCustomerCopyLink} className="mx-2 btn btn-secondary rounded-pill"> </Buttonbox>
                     </a> */}
                  </div>
               </div>
            </div>
            <div className="row gy-3 mb-6">
               <SliderBanner />
               <UpdatedNews />
               <Business />
               <Commision />
               <Rank />
            </div>
         </div>
      </main>
   )
}
export default DashboardOrg



