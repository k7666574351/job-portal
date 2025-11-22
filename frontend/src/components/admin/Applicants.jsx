import React, { useEffect } from "react";
import Navbar from "../shared/Navbar";
import ApplicantsTable from "./ApplicantsTable";
import { APPLICATION_API_END_POINT } from "../../utils/constant";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { setAllApplicants } from "../../redux/applicationSlice";
import axios from "axios";

const Applicants = () => {
  const { jobId } = useParams(); // ✅ correct param name
  const dispatch = useDispatch();
  const { applicants } = useSelector((store) => store.application); // ✅ fix selector

  useEffect(() => {
    const fetchAllApplicants = async () => {
      try {
        const res = await axios.get(
          `${APPLICATION_API_END_POINT}/${jobId}/applicants`, // ✅ fixed endpoint
          { withCredentials: true }
        );

        // ✅ depends on backend response
        // If backend returns { success, applications: [...] }
        dispatch(setAllApplicants(res.data.job.applications));

        // If backend returns { success, job: { applications: [...] } }
        // dispatch(setAllApplicants(res.data.job.applications));
      } catch (error) {
        console.log(error);
      }
    };
    fetchAllApplicants();
  }, [jobId, dispatch]);

  return (
    <div>
      <Navbar />
      <div className="max-w-7xl mx-auto">
        <h1 className="font-bold text-xl my-5">
          Applicants {applicants?.length || 0}
        </h1>
        <ApplicantsTable />
      </div>
    </div>
  );
};

export default Applicants;
