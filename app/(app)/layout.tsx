import React from "react";
import "./styles.css";
import "./globals.css";

export const metadata = {
  description: "Zimra",
  title: "Zimra",
};

export default async function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props;

  return (
    <html lang="en">
      <body>
        <main>{children}</main>
      </body>
    </html>
  );
}
