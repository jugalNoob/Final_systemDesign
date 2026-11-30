

const sendmail=()=>{

// 🔥 Send to different queues with Priorities
await Promise.allSettled([
  emailQueue.add(
    'welcome-email', 
    { email: userData.email }, 
    { priority: 1 } // Optional Job Options: Lower priority (not urgent)
  ), 
  
  emailQueue.add(
    'email-otp', 
    { email: userData.email }, 
    { priority: 2 }  // Optional Job Options: Highest priority (urgent!)
  ), 
  
  smsQueue.add(
    'sms-otp', 
    { phone: userData.phone }, 
    { priority: 3 }  // Optional Job Options: Highest priority (urgent!)
  )
]);

}


