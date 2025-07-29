import RobotViewer from "../components/RobotViewer";
import Form from "../components/Form";

const Contact = () => {
  return (
    <section className="h-screen max-sm:h-[180dvh] py-4 bg-black">
      <div className="w-full gap-3 h-full max-sm:flex-col-reverse max-w-[1100px] items-center flex">
        <RobotViewer />
        <Form />
      </div>
    </section>
  );
};

export default Contact;
