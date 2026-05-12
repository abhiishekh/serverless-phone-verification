type Props = {
  otp: string;
  setOtp: (value: string) => void;
};

const OtpInput = ({
  otp,
  setOtp,
}: Props) => {
  const handleChange = (
    value: string,
    index: number
  ) => {
    if (!/^[0-9]?$/.test(value)) {
      return;
    }

    const otpArray = otp.split('');

    otpArray[index] = value;

    const updatedOtp = otpArray.join('');

    setOtp(updatedOtp);

    // move forward
    if (value && index < 5) {
      const nextInput =
        document.getElementById(
          `otp-${index + 1}`
        );

      nextInput?.focus();
    }
  };

  const handlekeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    index:number
  ) => {
    // move backward on backspace
    if(
        e.key === 'Backspace' && 
        !otp[index] && 
        index>0
    ) {
        const prevInput = document.getElementById(
            `otp-${index - 1}`
        ) as HTMLInputElement;

        prevInput?.focus();
    }
  };

  return (
    <div className="flex justify-between gap-2">
      {Array.from({ length: 6 }).map(
        (_, index) => (
          <input
            key={index}
            id={`otp-${index}`}
            type="text"
            maxLength={1}
            value={otp[index] || ''}
            onChange={(e) =>
              handleChange(
                e.target.value,
                index
              )
            }
            onKeyDown={(e) => handlekeyDown(e, index)}
            className="w-12 h-12 text-center border-2 rounded-lg text-lg font-semibold bg-gray-200"
          />
        )
      )}
    </div>
  );
};

export default OtpInput;