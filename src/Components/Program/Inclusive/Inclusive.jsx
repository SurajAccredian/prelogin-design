import { useEffect, useState } from "react";
import Wrapper from "../../Wrappers/Wrapper";
import PROGRAM_INCLUSION from "../../../Assets/constants/program_inclusion.json";
import { useParams } from "react-router-dom";
import "../../../pages/Policies/Policy.css";
import NotFound from "../../NotFound/NotFound";
// import { CircularProgress } from "@mui/material";
// import { Download } from "lucide-react";

const Inclusive = () => {
  const { id } = useParams();
  // const location = useLocation();
  const [inclusiveWithId, setInclusiveWithId] = useState(null);
  // const [isDownloading, setIsDownloading] = useState(false);

  useEffect(() => {
    const data = PROGRAM_INCLUSION.find((policy) => policy.id === id);

    setInclusiveWithId(data);

    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth",
    });
  }, [id]);

  // const handleDownload = async () => {
  //   // const element = document.getElementById("program-inclusion");
  //   setIsDownloading(true);
  //   const printContents =
  //     document.getElementById("program-inclusion").innerHTML;
  //   const originalContents = document.body.innerHTML;

  //   // Replace body content with selected div
  //   document.body.innerHTML = printContents;
  //   setIsDownloading(false);
  //   window.print();

  //   document.body.innerHTML = originalContents;

  //   // html2canvas(element, { scale: 2, useCORS: true }).then((canvas) => {
  //   //   const imgData = canvas.toDataURL("image/png");

  //   //   const pdf = new jsPDF("p", "mm", "a4"); // portrait, mm, A4
  //   //   const imgProps = pdf.getImageProperties(imgData);
  //   //   const pdfWidth = pdf.internal.pageSize.getWidth();
  //   //   const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

  //   //   pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
  //   //   pdf.save(`${inclusiveWithId.title.replace(/\s+/g, "-")}-Inclusion.pdf`);
  //   // });
  // };

  // useEffect(() => {
  //   const url = new URL(window.location.href);
  //   const downloadStatus = url.searchParams.get("download");
  //   if (inclusiveWithId && downloadStatus) {
  //     // Wait for DOM to finish rendering
  //     // setIsDownloading(true);
  //     setTimeout(async () => {
  //       await handleDownload();
  //       url.searchParams.delete("download");
  //       window.history.replaceState(null, "", url);
  //     }, 1000);
  //   }
  // }, [inclusiveWithId, location]);

  if (!inclusiveWithId) {
    return <NotFound />;
  }

  return (
    <Wrapper>
      <div>
        <div className="w-full min-h-screen flex justify-center xl:px-12 px-4 font-circular">
          <div id="program-inclusion" className="max-w-[85rem] w-full py-8">
            {/* upper section */}
            <h1 className="lg:mt-0 mt-6 text-xl text-neutral-700 font-semibold text-center">
              Program Inclusion
            </h1>
            <h1 className="mt-4 text-lg text-neutral-600 font-medium text-center">
              {inclusiveWithId?.title}
            </h1>
            <div className="policy-inner w-full py-0 md:py-2 lg:py-4 mt-2 flex justify-center">
              <table border="1">
                <tbody>
                  {inclusiveWithId &&
                    (inclusiveWithId.data["institute name"] ===
                    "E&ICT Academy, IIT Guwahati"
                      ? // FIXED ORDER FOR IIT GUWAHATI
                        [
                          "institute name",
                          "program name",
                          "program faculty",
                          "duration",
                          "alumni status",
                          "certificates",
                          "physical copy of program completion certificate",
                          "campus immersion",
                          "campus immersion fee",
                          "program terms/pillars/modules",
                          "live session hours",
                          "capstone project",
                          "program highlights",
                          "minimum attendance required",
                          "industry immersion sessions",
                          "career assistance sessions",
                          "tools covered",
                        ].map((key) => {
                          const value = inclusiveWithId.data[key];
                          if (value === undefined) return null;

                          return (
                            <tr key={key}>
                              <td>{key}</td>
                              <td>
                                {Array.isArray(value) ? (
                                  <ol>
                                    {value.map((item, idx) => (
                                      <li key={idx}>{item}</li>
                                    ))}
                                  </ol>
                                ) : typeof value === "object" &&
                                  value !== null ? (
                                  <ol>
                                    {Object.entries(value).map(([k, v]) => (
                                      <li key={k}>{v}</li>
                                    ))}
                                  </ol>
                                ) : (
                                  value
                                )}
                              </td>
                            </tr>
                          );
                        })
                      : // DEFAULT ORDER FOR ALL OTHER UNIVERSITIES
                        Object.entries(inclusiveWithId.data).map(
                          ([key, value]) => (
                            <tr key={key}>
                              <td>{key}</td>
                              <td>
                                {Array.isArray(value) ? (
                                  <ol>
                                    {value.map((item, idx) => (
                                      <li key={idx}>{item}</li>
                                    ))}
                                  </ol>
                                ) : typeof value === "object" &&
                                  value !== null ? (
                                  <ol>
                                    {Object.entries(value).map(([k, v]) => (
                                      <li key={k}>{v}</li>
                                    ))}
                                  </ol>
                                ) : (
                                  value
                                )}
                              </td>
                            </tr>
                          )
                        ))}
                </tbody>
              </table>
            </div>
            <h3 className="mx-2">
              <span className="font-semibold">Disclaimer:</span>
              The timing, duration, instructors, and curriculum mentioned above
              are subject to change or revision based on prevailing
              circumstances and at the discretion of the concerned Institute or
              Accredian.
            </h3>
          </div>
        </div>
        {/* <div className="flex justify-center mb-10">
          <button
            type="button"
            className="flex  gap-2 p-2 rounded-md font-circular bg-universal text-white text-right"
            onClick={() => {
              // setIsDownloading(true);
              handleDownload();
            }}
          >
            <Download /> Download Program Inclusion
          </button>
        </div> */}
      </div>
      {/* {isDownloading && (
        <div className="fixed inset-0 bg-black bg-opacity-40 z-50 flex flex-row items-center justify-center  gap-4">
          <CircularProgress sx={{ color: "white" }} />
          <div className="text-white text-center font-medium">
            Please wait while we download the program inclusion
          </div>
        </div>
      )} */}
    </Wrapper>
  );
};

export default Inclusive;
