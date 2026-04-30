const generateOtp = () => {
    return Math.floor(100000 + Math.random() * 900000).toString(); // 6 digit OTP
  };
  
  
  const getOtpExpiry = () => {
    return new Date(Date.now() + 60 * 1000); // 5 mins
  };
  
  module.exports = {
    generateOtp,
    getOtpExpiry
  };