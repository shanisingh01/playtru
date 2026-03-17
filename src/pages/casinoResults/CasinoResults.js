import React from "react";
import { useEffect } from "react";

import {
  bgColor,
  buttonColors,
  getCurrentDateTimeLocal,
  searchSubstringInArrayObjects,
} from "../../utils/constants";
import {
  casinoReportHistoryAPI,
  getIndividualResultCasinoAPI,
} from "../../service/casino";
import moment from "moment";
import GenericIndividualResult from "../../pages/casino/components/GenericIndividualResult";
import { useParams } from "react-router-dom";

export default function CasinoResult() {
  const [from, setFrom] = React.useState(getCurrentDateTimeLocal());
  const [sport, setSport] = React.useState("DRAGON_TIGER_20");
  const [individualResult, setIndividualResult] = React.useState(null);
  const { id, shortName } = useParams();
  const [page, setPage] = React.useState(0);
  const [size, setSize] = React.useState(10);
  const [modalOpen, setModalOpen] = React.useState(false);
  const [data, setData] = React.useState([]);
  const [selectedMarket, setSelectedMarket] = React.useState({});
  const [marketData, setMarketData] = React.useState({});
  const getCasinoResult = async () => {
    const { response } = await casinoReportHistoryAPI({
      casinoGames: id ? id?.toUpperCase() : sport?.toUpperCase(),
      date: new Date(from).toISOString(),
      page: page,
      size: size,
    });
    setData(response.content);
  };

  const search = async (e) => {
    if (e.target.value == "") return getCasinoResult();

    setData(
      searchSubstringInArrayObjects(
        data,
        ["round_id", "winner"],
        e.target.value
      )
    );
  };
  const getIndividualResult = async (marketId) => {
    const { response } = await getIndividualResultCasinoAPI(marketId, id);
    setIndividualResult(response);
  };
  useEffect(() => {
    getCasinoResult();
  }, [size, page]);

  const handleRowClick = (item) => {
    setIndividualResult(item?.marketId);
    getIndividualResult(item?.marketId);
  };

  return (
    <div className="center-main-container report-page">
      <div className="center-container">
        <div className="card">
          <div className="card-header">
            <h4 className="card-title">Casino Results</h4>
          </div>
          {individualResult && (
            <>
              <div className="modal-backdrop fade show" />
              <GenericIndividualResult
                data={individualResult}
                GAME_ID={id}
                shortName={shortName}
                onClose={() => setIndividualResult(null)}
              />
            </>
          )}
          <div className="card-body">
            <div className="report-form">
              <div className="row row5">
                <div className="col-lg-2 col-md-3 col-5">
                  <div className="mb-2 custom-datepicker">
                    <input
                      type="date"
                      className="form-control"
                      value={moment(from).format("YYYY-MM-DD")}
                      onChange={(e) => setFrom(e.target.value)}
                    />
                  </div>
                </div>
                <div className="col-lg-2 col-md-3 col-7">
                  <div className="mb-2 input-group position-relative">
                    <select
                      onChange={(e) => {
                        setSport(e.target.value);
                      }}
                      value={id?.toLowerCase()}
                      className="form-select"
                      name="type"
                    >
                      <option value="" disabled="">
                        Select Casino Type
                      </option>
                      <option value="teen">Teenpatti 1-day</option>
                      <option value="poker">Poker 1-Day</option>
                      <option value="3cardj">3 Cards Judgement</option>
                      <option value="aaa">Amar Akbar Anthony</option>
                      <option value="ab20">Andar Bahar</option>
                      <option value="abj">Andar Bahar 2</option>
                      <option value="baccarat">Baccarat</option>
                      <option value="baccarat2">Baccarat 2</option>
                      <option value="btable">Bollywood Casino</option>
                      <option value="card32">32 Cards A</option>
                      <option value="card32eu">32 Cards B</option>
                      <option value="cmatch20">Cricket Match 20-20</option>
                      <option value="cmeter">Casino Meter</option>
                      <option value="cricketv">Cricket V</option>
                      <option value="cricketv2">Cricket V2</option>
                      <option value="cricketv3">5Five Cricket</option>
                      <option value="dt20">20-20 Dragon Tiger</option>
                      <option value="dt202">20-20 Dragon Tiger 2</option>
                      <option value="dt6">1 Day Dragon Tiger</option>
                      <option value="dtl20">20-20 D T L</option>
                      <option value="lottcard">Lottery</option>
                      <option value="lucky7">Lucky 7 - A</option>
                      <option value="lucky7eu">Lucky 7 - B</option>
                      <option value="poker20">20-20 Poker</option>
                      <option value="poker6">Poker 6 Players</option>
                      <option value="teen20">20-20 Teenpatti</option>
                      <option value="teen8">Teenpatti Open</option>
                      <option value="teen9">Teenpatti Test</option>
                      <option value="war">Casino War</option>
                      <option value="worli">Worli Matka</option>
                      <option value="worli2">Instant Worli</option>
                      <option value="teen6">Teenpatti - 2.0</option>
                      <option value="queen">Queen</option>
                      <option value="race20">Race20</option>
                      <option value="lucky7eu2">Lucky 7 - C</option>
                      <option value="superover">Super Over</option>
                      <option value="trap">The Trap</option>
                      <option value="patti2">2 Cards Teenpatti</option>
                      <option value="teensin">29Card Baccarat</option>
                      <option value="teenmuf">Muflis Teenpatti</option>
                      <option value="race17">Race to 17</option>
                      <option value="teen20b">20-20 Teenpatti B</option>
                      <option value="trio">Trio</option>
                      <option value="notenum">Note Number</option>
                      <option value="teen2024">Teen 20 24</option>
                      <option value="kbc">K.B.C</option>
                      <option value="teen120">1 CARD 20-20</option>
                      <option value="teen1">1 CARD ONE-DAY</option>
                      <option value="vteen20">V-20-20 Teenpatti</option>
                      <option value="vteen">V-Teenpatti 1-day</option>
                      <option value="vdt6">V-1 Day Dragon Tiger</option>
                      <option value="vdt20">V-20-20 Dragon Tiger</option>
                      <option value="vlucky7">V-Lucky 7 - A</option>
                      <option value="vrace17">V-Race to 17</option>
                      <option value="vteenmuf">V-Muflis Teenpatti</option>
                      <option value="vaaa">V-Amar Akbar Anthony</option>
                      <option value="vbtable">V-Bollywood Casino</option>
                      <option value="vbaccarat">V-Baccarat</option>
                      <option value="vtrio">V-Trio</option>
                      <option value="vtrap">V-The Trap</option>
                      <option value="ab3">ANDAR BAHAR 50 CARDS</option>
                      <option value="vdtl20">V-20-20 D T L</option>
                      <option value="aaa2">Amar Akbar Anthony 2</option>
                      <option value="vivo">Vivo Gaming</option>
                      <option value="snakes-and-ladders">
                        snakes and ladders
                      </option>
                      <option value="roulette">roulette</option>
                      <option value="race2">Race to 2nd</option>
                      <option value="teen3">Instant Teenpatti</option>
                      <option value="ballbyball">Ball By Ball</option>
                      <option value="teen33">Instant Teenpatti 3.0</option>
                      <option value="sicbo2">Sic Bo 2</option>
                      <option value="teen41">Queen Top Open Teenpatti</option>
                      <option value="teen42">Jack Top Open Teenpatti</option>
                      <option value="lucky15">Lucky 15</option>
                    </select>
                  </div>
                </div>
                <div className="col-lg-2 col-md-2 d-grid">
                  <button
                    onClick={getCasinoResult}
                    type="submit"
                    className="btn btn-primary btn-block"
                  >
                    Submit
                  </button>
                </div>
              </div>
              <div className="row row10 mt-2 justify-content-between">
                <div className="col-lg-2 col-6">
                  <div className="mb-2 input-group position-relative">
                    <span className="me-2">Show</span>
                    <select
                      onChange={(e) => {
                        setSize(e.target.value);
                      }}
                      className="form-select"
                    >
                      <option value={10}>10</option>
                      <option value={20}>20</option>
                      <option value={30}>30</option>
                      <option value={40}>40</option>
                      <option value={50}>50</option>
                    </select>
                    <span className="ms-2">Entries</span>
                  </div>
                </div>
                <div className="col-lg-2 col-6">
                  <div className="mb-2 input-group position-relative">
                    <span className="me-2">Search:</span>
                    <input
                      type="search"
                      className="form-control"
                      placeholder="0 records..."
                      defaultValue=""
                    />
                  </div>
                </div>
              </div>
              <div className="mt-2 table-responsive">
                <table
                  role="table"
                  className="table table-bordered table-striped"
                >
                  <thead>
                    <tr role="row">
                      <th colSpan={1} role="columnheader" className="round-id">
                        Round ID
                      </th>
                      <th colSpan={1} role="columnheader">
                        Winner
                      </th>
                    </tr>
                  </thead>
                  <tbody role="rowgroup">
                    {data?.map((item, index) => {
                      return (
                        <tr
                          key={index}
                          role="row"
                          onClick={() => handleRowClick(item)}
                          style={{ cursor: "pointer" }}
                        >
                          <td role="cell" className="round-id">
                            {item.marketId}
                          </td>
                          <td role="cell">{item.winner}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                  <tfoot>
                    {/* Pagination */}
                    <tr>
                      <td colSpan={2}>
                        <div className="d-flex justify-content-between">
                          <div>
                            <button
                              onClick={() => setPage(page - 1)}
                              className="btn btn-primary"
                              disabled={page == 0}
                            >
                              Previous
                            </button>
                          </div>
                          <div>
                            <button
                              onClick={() => setPage(page + 1)}
                              className="btn btn-primary"
                              disabled={data.length < size}
                            >
                              Next
                            </button>
                          </div>
                        </div>
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
      {modalOpen && (
        <GenericIndividualResult
          data={selectedMarket}
          shortName={sport}
          onClose={() => setModalOpen(false)}
        />
      )}
    </div>
  );
}
