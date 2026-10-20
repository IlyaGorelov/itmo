<%@ page contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>
  <%@ taglib prefix="c" uri="jakarta.tags.core" %>
    <!doctype html>
    <html lang="en">

    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Lab 3</title>
      <link rel="stylesheet" href="styles.css" />
    </head>

    <body>
      <div class="layout">
        <header>Горелов Илья Александрович, P3231, Вариант: 45699</header>

        <div class="top-row">
          <div class="canvas-wrapper">
            <canvas id="myCanvas" width="500" height="500"></canvas>
          </div>

          <div class="form-panel">
            <h2>Параметры</h2>
            <form id="myForm" action="${pageContext.request.contextPath}/controller" method="post">
              <table class="form-grid">
                <tr>
                  <td>
                    <div class="input-group">
                      <label>Изменение X:</label>

                      <c:forEach var="i" begin="0" end="8">
                        <c:set var="x" value="${i - 4}" />

                        <label class="radio-item">
                          <input type="radio" name="x" value="${x}" ${sessionScope.formX==x.toString() ? "checked" : ""
                            } />
                          <label>${x}</label>
                        </label>
                      </c:forEach>
                    </div>

                    <div class="error" id="errorX"></div>
                  </td>
                </tr>

                <tr>
                  <td>
                    <div class="input-group">
                      <label for="y">Изменение Y:</label>
                      <input id="y" name="y" maxlength="10"
                        value="${sessionScope.formY != null ? sessionScope.formY : ''}" />
                      <span class="hint" id="yHint">(-5,…,5)</span>
                    </div>
                    <div class="error" id="errorY"></div>
                  </td>
                </tr>

                <tr>
                  <td>
                    <div class="input-group">
                      <label for="r">Изменение R:</label>
                      <select id="r" name="r">
                        <option value="" disabled ${empty sessionScope.formR ? "selected" : "" }>
                          Выберите R
                        </option>
                        <option value="1" ${sessionScope.formR=='1' ? "selected" : "" }>1</option>
                        <option value="1.5" ${sessionScope.formR=='1.5' ? "selected" : "" }>1.5</option>
                        <option value="2" ${sessionScope.formR=='2' ? "selected" : "" }>2</option>
                        <option value="2.5" ${sessionScope.formR=='2.5' ? "selected" : "" }>2.5</option>
                        <option value="3" ${sessionScope.formR=='3' ? "selected" : "" }>3</option>
                      </select>
                    </div>
                    <div class="error" id="errorR"></div>
                  </td>
                </tr>

                <tr>
                  <td>
                    <div class="actions">
                      <input type="submit" value="Отправить" />
                    </div>
                  </td>
                </tr>
              </table>
            </form>
          </div>
        </div>


        <div class="bottom-row">
          <div class="bottom-header">
            <div class="section-title">Результаты</div>
            <form action="${pageContext.request.contextPath}/controller" method="post">
              <input type="hidden" name="action" value="clear">
              <button type="submit" id="clear">Очистить</button>
            </form>
          </div>
          <table id="resultTable">
            <thead>
              <tr>
                <th>№</th>
                <th>X</th>
                <th>Y</th>
                <th>R</th>
                <th>Попали?</th>
                <th>Дата и время</th>
                <th>Время выполнения, мс</th>
              </tr>
            </thead>
            <tbody id="resultBody">
              <c:forEach var="result" items="${results.results}" varStatus="status">
                <tr data-x="${result.x}" data-y="${result.y}" data-r="${result.r}" data-hit="${result.checkingResult}">
                  <td>${status.count}</td>
                  <td>${result.x}</td>
                  <td>${result.y}</td>
                  <td>${result.r}</td>
                  <td>${result.checkingResult ? "Да" : "Нет"}</td>
                  <td>
                    <time class="resultTime" datetime="${result.currentTime}">
                      ${result.currentTime}
                    </time>
                  </td>
                  <td>${result.executionTimeMs}</td>
                </tr>
              </c:forEach>
            </tbody>
          </table>
        </div>
      </div>

      <script src="${pageContext.request.contextPath}/js/main.js" type="module"></script>
    </body>

    </html>