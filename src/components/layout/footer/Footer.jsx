import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer id="footer">
      <div className="container">
        <div className="footer-content">
          
          {/* Левая колонка с логотипом */}
          <div className="footer-logo-block">
            <div className="footer-logo">
              <span className="the">THE</span>
              <span className="movie">MOVIE</span>
              <span className="db">DB</span>
              <div className="logo-dots">
                <span className="dot-cyan"></span>
                <span className="dot-cyan-long"></span>
              </div>
            </div>
          </div>

          {/* Колонки со ссылками */}
          <div className="footer-links-block">
            <div className="footer-column">
              <h3>Главное</h3>
              <ul>
                <li><a href="#">О TMDB</a></li>
                <li><a href="#">Документация API</a></li>
                <li><a href="#">API для бизнеса</a></li>
                <li><a href="#">Статус системы</a></li>
              </ul>
            </div>

            <div className="footer-column">
              <h3>Участвуйте</h3>
              <ul>
                <li><a href="#">Библия редакторов</a></li>
                <li><a href="#">Добавить новый фильм</a></li>
                <li><a href="#">Добавить новый сериал</a></li>
              </ul>
            </div>

            <div className="footer-column">
              <h3>Сообщество</h3>
              <ul>
                <li><a href="#">Руководства</a></li>
                <li><a href="#">Доска почёта</a></li>
                <li><a href="#">Форумы поддержки</a></li>
              </ul>
            </div>

            <div className="footer-column">
              <h3>О праве</h3>
              <ul>
                <li><a href="#">Условия использования</a></li>
                <li><a href="#">API Правила использования</a></li>
                <li><a href="#">Политика конфиденциальности</a></li>
                <li><a href="#">Политика DMCA</a></li>
              </ul>
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;