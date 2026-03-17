import React from "react";

export default function AndarBahar2Rules() {
  return (
    <div className="modal-body">
      <div>
        <style
          type="text/css"
          dangerouslySetInnerHTML={{
            __html:
              '\n        .rules-section .row.row5 {\n            margin-left: -5px;\n            margin-right: -5px;\n        }\n        .rules-section .pl-2 {\n            padding-left: .5rem !important;\n        }\n        .rules-section .pr-2 {\n            padding-right: .5rem !important;\n        }\n        .rules-section .row.row5 > [class*="col-"], .rules-section .row.row5 > [class*="col"] {\n            padding-left: 5px;\n            padding-right: 5px;\n        }\n        .rules-section\n        {\n            text-align: left;\n            margin-bottom: 10px;\n        }\n        .rules-section .table\n        {\n            color: #fff;\n            border:1px solid #444;\n            background-color: #222;\n            font-size: 12px;\n        }\n        .rules-section .table td, .rules-section .table th\n        {\n            border-bottom: 1px solid #444;\n        }\n        .rules-section ul li, .rules-section p\n        {\n            margin-bottom: 5px;\n        }\n        .rules-section::-webkit-scrollbar {\n            width: 8px;\n        }\n        .rules-section::-webkit-scrollbar-track {\n            background: #666666;\n        }\n\n        .rules-section::-webkit-scrollbar-thumb {\n            background-color: #333333;\n        }\n        .rules-section .rules-highlight\n        {\n            color: #FDCF13;\n            font-size: 16px;\n        }\n        .rules-section .rules-sub-highlight {\n            color: #FDCF13;\n            font-size: 14px;\n        }\n        .rules-section .list-style, .rules-section .list-style li\n        {\n            list-style: disc;\n        }\n        .rules-section .rule-card\n        {\n            height: 20px;\n            margin-left: 5px;\n        }\n        .rules-section .card-character\n        {\n            font-family: Card Characters;\n        }\n        .rules-section .red-card\n        {\n            color: red;\n        }\n        .rules-section .black-card\n        {\n            color: black;\n        }\n        .rules-section .cards-box\n        {\n            background: #fff;\n            padding: 6px;\n            display: inline-block;\n            color: #000;\n            min-width: 150px;\n        }\n        .rules-section img\n        {\n            height: 30px;\n            margin-right: 5px;\n        }\n        .rules-section .casino-tabs {\n            background-color: #222 !important;\n            border-radius: 0;\n        }\n        .rules-section .casino-tabs .nav-tabs .nav-link\n        {\n            color: #fff !important;\n        }\n        .rules-section .casino-tabs .nav-tabs .nav-link.active\n        {\n            color: #FDCF13 !important;\n            border-bottom: 3px solid #FDCF13 !important;\n        }\n    ',
          }}
        />
        <div className="rules-section">
          <h6 className="rules-highlight">Rules</h6>
          <ul className="pl-4 pr-4 list-style">
            <li>
              Andar Bahar is a very simple game that involves the use of a
              single pack of cards.Game is played between the House and the
              Player. The dealer deals a single card face up on the Joker place
              and then proceeds to deal cards face up on A (ANDAR) and B (BAHAR)
              spots. When a card appears that matches the value of the Joker
              card then the game ends. Before the start of the game, players bet
              on which side they think the game will end.
            </li>
            <li>
              Before dealer starts dealing/opening cards from the deck, he/she
              also offers a side bet to the players who have estimated time to
              bet if the card/joker will be dealt as the 1st card.
            </li>
            <li>
              If the 1st placed card doesn't match the value of the Joker's
              card, the game continues and the dealer then offers the option to
              players to put their 2nd bet on the same joker card to be dealt
              either on ANDAR or on BAHAR. The players again have estimated time
              to decide if they want to place a 2nd bet. Dealer deals the cards
              one at a time alternating between two spots.
            </li>
            <li>
              If the 1st dealt card in 1st bet matches the joker’s card, Bahar
              side wins with payout 1:0,5
            </li>
            <li>
              If the 1st dealt card in 1st bet matches the joker’s card, Andar
              side wins with payout 1:0,5
            </li>
            <li>
              If the 2nd dealt card in 1st bet matches the joker’s card, Bahar
              side wins with payout 1:0,5
            </li>
            <li>
              If the 2nd dealt card in 1st bet matches the joker’s card, Andar
              side wins with payou 1:0,5
            </li>
          </ul>
        </div>
      </div>
      <div>
        <style
          type="text/css"
          dangerouslySetInnerHTML={{
            __html:
              '\n        .rules-section .row.row5 {\n            margin-left: -5px;\n            margin-right: -5px;\n        }\n        .rules-section .pl-2 {\n            padding-left: .5rem !important;\n        }\n        .rules-section .pr-2 {\n            padding-right: .5rem !important;\n        }\n        .rules-section .row.row5 > [class*="col-"], .rules-section .row.row5 > [class*="col"] {\n            padding-left: 5px;\n            padding-right: 5px;\n        }\n        .rules-section\n        {\n            text-align: left;\n            margin-bottom: 10px;\n        }\n        .rules-section .table\n        {\n            color: #fff;\n            border:1px solid #444;\n            background-color: #222;\n            font-size: 12px;\n        }\n        .rules-section .table td, .rules-section .table th\n        {\n            border-bottom: 1px solid #444;\n        }\n        .rules-section ul li, .rules-section p\n        {\n            margin-bottom: 5px;\n        }\n        .rules-section::-webkit-scrollbar {\n            width: 8px;\n        }\n        .rules-section::-webkit-scrollbar-track {\n            background: #666666;\n        }\n\n        .rules-section::-webkit-scrollbar-thumb {\n            background-color: #333333;\n        }\n        .rules-section .rules-highlight\n        {\n            color: #FDCF13;\n            font-size: 16px;\n        }\n        .rules-section .rules-sub-highlight {\n            color: #FDCF13;\n            font-size: 14px;\n        }\n        .rules-section .list-style, .rules-section .list-style li\n        {\n            list-style: disc;\n        }\n        .rules-section .rule-card\n        {\n            height: 20px;\n            margin-left: 5px;\n        }\n        .rules-section .card-character\n        {\n            font-family: Card Characters;\n        }\n        .rules-section .red-card\n        {\n            color: red;\n        }\n        .rules-section .black-card\n        {\n            color: black;\n        }\n        .rules-section .cards-box\n        {\n            background: #fff;\n            padding: 6px;\n            display: inline-block;\n            color: #000;\n            min-width: 150px;\n        }\n        .rules-section img\n        {\n            height: 30px;\n            margin-right: 5px;\n        }\n        .rules-section .casino-tabs {\n            background-color: #222 !important;\n            border-radius: 0;\n        }\n        .rules-section .casino-tabs .nav-tabs .nav-link\n        {\n            color: #fff !important;\n        }\n        .rules-section .casino-tabs .nav-tabs .nav-link.active\n        {\n            color: #FDCF13 !important;\n            border-bottom: 3px solid #FDCF13 !important;\n        }\n    ',
          }}
        />
        <div className="rules-section">
          <h6 className="rules-highlight">Payout</h6>
          <div className="table-responsive">
            <table className="table">
              <thead>
                <tr>
                  <th>Bet</th>
                  <th>Description</th>
                  <th>Payout</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1st Bet Bahar</td>
                  <td>Payout if Bahar Wins on the 1st bet</td>
                  <td>1 to 1</td>
                </tr>
                <tr>
                  <td>1st Bet Andar</td>
                  <td>Payout if Andar wins on the 1st bet </td>
                  <td>1 to 1</td>
                </tr>
                <tr>
                  <td>2nd Bet Bahar</td>
                  <td>Payout if Bahar wins on the 2nd bet </td>
                  <td>1 to 1</td>
                </tr>
                <tr>
                  <td>2nd Bet Andar </td>
                  <td>Payout if Andar wins on the 1st bet</td>
                  <td>1 to 1</td>
                </tr>
                <tr>
                  <td>Side Bets Bahar</td>
                  <td>Payout for winning side bet.</td>
                  <td>1 to 14</td>
                </tr>
                <tr>
                  <td>Side Bets Andar</td>
                  <td>Payout for winning side bet.</td>
                  <td>1 to 14</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
