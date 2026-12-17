import handler from "../server.mjs";
export default handler;
export const config = {
  maxDuration: 60,
  api: {
    bodyParser: false,
  },
};
