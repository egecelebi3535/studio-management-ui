import StatCard from '../components/StatCard.jsx';

import ScheduleTable from '../components/ScheduleTable.jsx';

import { rooms, members, trainers, sessions } from "../src/data/studioData.js";

export default function HomePage() {
    return (
      <>
              <section className="stats" aria-label="Stüdyo Özeti">
                <StatCard label = "Salon"value ={rooms.length}/>
                <StatCard label = "Üye"value = {members.length}/>
                <StatCard label = "Eğitmen"value = {trainers.length}/>
              </section>

                    <section className="schedule">
                      <h2>Bugünün Ders Programı</h2>
                      <ScheduleTable rows = {sessions} />
                    </section>
                    </>

    )
}