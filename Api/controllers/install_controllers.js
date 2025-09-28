import install_service from "../services/install_servise.js";
// Create a function to handle the install request 
const install = async(req, res, next)=> {
  // Call the install service to create the database tables 
  const installMessage = await install_service();
  // Check if the install was successful or not and send the appropriate response to the client
  if (installMessage.status === 200) {
    // If successful, send a response to the client 
    res.status(200).json({
      message: installMessage
    });
  } else {
    // If unsuccessful, send a response to the client 
    res.status(500).json({
      message: installMessage
    });
  }
}


export default install;