export type Inquiry = {
  name: string;
  mobile: string;
  email: string;
  message: string;
};

export function inquiryError({ name, mobile, email, message }: Inquiry) {
  if (!name.trim() || name.length > 90 || /[\r\n]/.test(name))
    return { field: "name", message: "Enter your name." };
  if (
    mobile &&
    (!/^\+?[\d\s().-]+$/.test(mobile) ||
      !/^\d{7,15}$/.test(mobile.replace(/\D/g, "")) ||
      mobile.length > 25 ||
      /[\r\n]/.test(mobile))
  )
    return {
      field: "mobile",
      message: "Enter a mobile number with 7 to 15 digits, or leave it blank.",
    };
  if (email.length > 254 || !/^[^\s<>,;@]+@[^\s<>,;@]+\.[^\s<>,;@]+$/.test(email))
    return { field: "email", message: "Enter a valid email so I can reply." };
  if (!message.trim() || message.length > 3000)
    return { field: "message", message: "Enter a message of up to 3,000 characters." };
}
