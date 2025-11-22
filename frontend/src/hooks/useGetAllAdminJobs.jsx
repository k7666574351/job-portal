import { setAllAdminJobs } from '../redux/jobSlice';
import { JOB_API_END_POINT } from '../utils/constant.js';
import React, { useEffect, useCallback } from 'react';
import { useDispatch } from 'react-redux';
import axios from 'axios';

const useGetAllAdminJobs = () => {
  const dispatch = useDispatch();

  // ✅ useCallback so we can reuse this function
  const fetchAllAdminJobs = useCallback(async () => {
    try {
      const res = await axios.get(`${JOB_API_END_POINT}/getadminjobs`, {
        withCredentials: true,
      });
      if (res.data.success) {
        dispatch(setAllAdminJobs(res.data.jobs));
      }
    } catch (error) {
      console.log(error);
    }
  }, [dispatch]);

  // Run once when hook is mounted
  useEffect(() => {
    fetchAllAdminJobs();
  }, [fetchAllAdminJobs]);

  // ✅ return function so component can trigger re-fetch anytime
  return fetchAllAdminJobs;
};

export default useGetAllAdminJobs;
