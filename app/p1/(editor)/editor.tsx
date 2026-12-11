"use client";

import { P1Editor } from "@pantheon-systems/p1-next-sdk/editor";
import config from "../../../puck.config";

export default function Editor() {
  return <P1Editor config={config} />;
}
