-- Oude data verwijderen
DROP TABLE IF EXISTS scores;
DROP TABLE IF EXISTS rounds;

-- Scores tabel
CREATE TABLE scores (
    id SERIAL PRIMARY KEY,
    player VARCHAR(50) NOT NULL,
    points INTEGER NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_scores_player ON scores(player);

-- Rondes geschiedenis
CREATE TABLE rounds (
    id SERIAL PRIMARY KEY,
    created_at TIMESTAMP DEFAULT NOW(),
    data JSONB NOT NULL
);

CREATE INDEX idx_rounds_created_at ON rounds(created_at DESC);

-- Nieuwe spelers met 0 punten
INSERT INTO scores (player, points) VALUES
('mynk', 0),
('sam', 0),
('koen', 0),
('tamir', 0),
('boaz', 0),
('leon', 0);

-- Controle
SELECT player, SUM(points) AS total
FROM scores
GROUP BY player
ORDER BY total ASC;