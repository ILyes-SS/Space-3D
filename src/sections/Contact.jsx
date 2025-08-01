import RobotViewer from "../components/RobotViewer";
import Form from "../components/Form";

const Contact = () => {
  return (
    <section className="h-screen min-h-[800px] overflow-hidden  py-4 px-4 bg-black flex justify-center">
      <div className="w-full gap-3 h-full max-sm:flex-col-reverse max-w-[1100px] items-center flex">
        <RobotViewer />
        <Form />
      </div>
    </section>
  );
};

export default Contact;
