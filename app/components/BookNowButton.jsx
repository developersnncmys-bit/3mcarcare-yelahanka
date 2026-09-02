"use client";

import { useBookingModal } from "./BookingModalProvider";

export default function BookNowButton({
  as: Tag = "button",
  className,
  children,
  onClick,
  ...rest
}) {
  const { openModal } = useBookingModal();

  const handleClick = (e) => {
    onClick?.(e);
    if (e.defaultPrevented) return;
    openModal();
  };

  const typeProp = Tag === "button" ? { type: "button" } : {};

  return (
    <Tag className={className} onClick={handleClick} {...typeProp} {...rest}>
      {children}
    </Tag>
  );
}
