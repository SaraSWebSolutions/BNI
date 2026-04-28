const generateOtp = () => {
    return Math.floor(1000 + Math.random() * 9000).toString(); // 4 digit OTP
  };
  
  const getOtpExpiry = () => {
    return new Date(Date.now() + 5 * 60 * 1000); // 5 mins
  };
  
  module.exports = {
    generateOtp,
    getOtpExpiry
  };