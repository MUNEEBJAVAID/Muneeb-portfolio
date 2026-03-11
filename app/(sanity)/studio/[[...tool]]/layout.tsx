import type { Metadata } from "next";
import type React from "react";


export const metadata: Metadata = {
  title: "Muneeb's Portfolio Studio",
  description: "Manage content for Muneeb's portfolio website",
};

const Layout: React.FC<{ children: React.ReactNode }> = (props) => {
  return (
    <html lang="en">
      <body>
        {props.children}

      </body>
    </html>
  );
};

export default Layout;
