import {
  StatusBar,
  StyleSheet,
  View,
  Text,
  FlatList,
  Pressable,
  Dimensions,
  Image,
} from 'react-native';
import { JSX, useEffect, useMemo } from 'react';
import { useState } from 'react';
import Toast from 'react-native-toast-message';

//Assets import
import cross from '../assets/icons/cross.png';
import circle from '../assets/icons/circle.png';

// External libaries
import Snackbar from 'react-native-snackbar';
import { Shadow } from 'react-native-shadow-2';
import { SafeAreaView } from 'react-native-safe-area-context';
import Sound from 'react-native-sound';

// Componenents
import Icons from './components/Icons';

function App(): JSX.Element {
  // States
  const [isCross, setIsCross] = useState<boolean>(() =>
    Math.random() < 0.5 ? false : true,
  ); // who will be the first mover
  const [gameWinner, setGameWinner] = useState<string>('');
  const [gameState, setGameState] = useState(new Array(9).fill('empty', 0, 9));
  const [humanScore, setHumanScore] = useState<number>(0);
  const [botScore, setBotScore] = useState<number>(0);

  // Functions
  const reloadGame = (msg: string) => {
    setIsCross(() => (Math.random() < 0.5 ? false : true));
    setGameWinner('');
    setGameState(new Array(9).fill('empty', 0, 9));
    Toast.show({
      type: 'success',
      text1: msg,
      position: 'bottom',
    });
  };

  const checkIsWinner = () => {
    if (
      gameState[0] != 'empty' &&
      gameState[0] === gameState[1] &&
      gameState[1] === gameState[2]
    ) {
      setGameWinner(`${gameState[0]}`);
    } else if (
      gameState[3] != 'empty' &&
      gameState[3] === gameState[4] &&
      gameState[4] === gameState[5]
    ) {
      setGameWinner(`${gameState[3]}`);
    } else if (
      gameState[6] != 'empty' &&
      gameState[6] === gameState[7] &&
      gameState[7] === gameState[8]
    ) {
      setGameWinner(`${gameState[6]}`);
    } else if (
      gameState[0] != 'empty' &&
      gameState[0] === gameState[3] &&
      gameState[3] === gameState[6]
    ) {
      setGameWinner(`${gameState[0]}`);
    } else if (
      gameState[1] != 'empty' &&
      gameState[1] === gameState[4] &&
      gameState[4] === gameState[7]
    ) {
      setGameWinner(`${gameState[1]}`);
    } else if (
      gameState[2] != 'empty' &&
      gameState[2] === gameState[5] &&
      gameState[5] === gameState[8]
    ) {
      setGameWinner(`${gameState[2]}`);
    } else if (
      gameState[0] != 'empty' &&
      gameState[0] === gameState[4] &&
      gameState[4] === gameState[8]
    ) {
      setGameWinner(`${gameState[0]}`);
    } else if (
      gameState[2] != 'empty' &&
      gameState[2] === gameState[4] &&
      gameState[4] === gameState[6]
    ) {
      setGameWinner(`${gameState[2]}`);
    }
  };

  const onChangeItem = (itemNumber: number) => {
    if (gameWinner) {
      return Snackbar.show({
        text: gameWinner,
        backgroundColor: '#000000',
        textColor: '#FFFFFF',
        duration: Snackbar.LENGTH_SHORT,
      });
    }

    if (gameState[itemNumber] === 'empty') {
      gameState[itemNumber] = isCross ? 'cross' : 'circle'; // as becuase we're using setIsCros so we can update the array like this.
      isCross ? playSound('cross') : playSound('circle');
      // setGameState(prev => {
      //   const newState = [...prev];
      //   newState[itemNumber] = isCross ? 'cross' : 'circle';
      //   return newState;
      // });

      setIsCross(!isCross);
    } else {
      return Snackbar.show({
        text: 'Position is already filled',
        backgroundColor: '#000000',
        textColor: '#FFFFFF',
        duration: Snackbar.LENGTH_SHORT,
      });
    }

    checkIsWinner();
  };

  const bot = () => {
    console.log('Bot is playing');
    const emptyBox = [];
    // Filtering the empty boxes
    for (let i = 0; i < gameState.length; i++) {
      if (gameState[i] === 'empty') emptyBox.push(i);
    }
    const randomIndex = emptyBox[Math.floor(Math.random() * emptyBox.length)];
    onChangeItem(randomIndex);
  };

  const sounds = useMemo(() => {
    const crossSound = new Sound('cross.mp3', Sound.MAIN_BUNDLE, error => {
      if (error) console.log('Failed to load cross sound', error);
    });

    const circleSound = new Sound('circle.mp3', Sound.MAIN_BUNDLE, error => {
      if (error) console.log('Failed to load circle sound', error);
    });

    const winSound = new Sound('win.mp3', Sound.MAIN_BUNDLE, error => {
      if (error) console.log('Failed to load win sound', error);
    });

    return { crossSound, circleSound, winSound };
  }, []);

  useEffect(() => {
    Sound.setCategory('Playback');

    // Cleanup sounds on unmount
    return () => {
      sounds.crossSound?.release();
      sounds.circleSound?.release();
      sounds.winSound?.release();
    };
  }, [sounds]);

  const playSound = (name: 'cross' | 'circle' | 'win') => {
    if (name === 'cross') {
      sounds.crossSound.play();
    } else if (name === 'circle') {
      sounds.circleSound.play();
    } else if (name === 'win') {
      sounds.winSound.play();
    }
  };

  // useEffects
  useEffect(() => {
    if (gameWinner) {
      playSound('win');
      if (gameWinner === 'circle') {
        setHumanScore(prev => prev + 1);
      } else if (gameWinner === 'cross') {
        setBotScore(prev => prev + 1);
      }
    }
  }, [gameWinner]);

  useEffect(() => {
    if (gameWinner) return;

    const isBoardEmpty = gameState.some(cell => cell === 'empty');

    if (isCross && isBoardEmpty) {
      setTimeout(() => {
        bot();
      }, Math.floor(Math.random() * 3000) + 1000);
    } else {
      //console.log('Condition not matched ', isCross, isBoardEmpty);
    }
  }, [gameState, isCross]);

  return (
    <>
      <SafeAreaView style={{ backgroundColor: '#232c46' }}>
        <StatusBar
          backgroundColor={'#232c46'}
          barStyle="light-content"
          hidden={false}
          translucent={false}
        />
        <View style={styles.viewMain}>
          {gameWinner ? (
            <View style={[styles.playerInfo, styles.winnerInfo]}>
              <Image
                source={gameWinner == 'cross' ? cross : circle}
                style={{ width: 25, height: 25, marginRight: 10 }}
              />
              <Text style={styles.winnerTxt}>Won The Game 🎉</Text>
            </View>
          ) : (
            <View style={styles.playerInfo}>
              <Text style={styles.gameTurnTxt}>
                {' '}
                {isCross ? 'X' : 'O'}' TURN
              </Text>
            </View>
          )}

          <View style={styles.viewPlayerlist}>
            <View style={styles.players}>
              <Image source={circle} style={{ width: 25, height: 25 }} />
              <View style={styles.playerCard}>
                <Text style={styles.playerCardTxt}>You :</Text>
                <Text style={styles.playerCardTxt}>{humanScore}</Text>
              </View>
            </View>

            <View style={styles.players}>
              <Image source={cross} style={{ width: 25, height: 25 }} />
              <View style={styles.playerCard}>
                <Text style={styles.playerCardTxt}>Bot :</Text>
                <Text style={styles.playerCardTxt}>{botScore}</Text>
              </View>
            </View>
          </View>

          <View style={styles.board}>
            <FlatList
              numColumns={3}
              data={gameState}
              style={styles.grid}
              renderItem={({ item, index }) => (
                <Pressable
                  key={index}
                  style={styles.card}
                  onPress={() => onChangeItem(index)}
                  disabled={isCross}
                >
                  <Icons name={item} />
                </Pressable>
              )}
            />
          </View>
          {isCross && !gameWinner && (
            <View
              style={{
                justifyContent: 'center',
                alignItems: 'center',
                marginTop: 15,
              }}
            >
              <Text
                style={{
                  fontSize: 16,
                  color: 'white',
                  fontFamily: 'JosefinSans-Medium',
                }}
              >
                Bot is thinking🤔...
              </Text>
            </View>
          )}
          <Shadow
            distance={0}
            startColor={'#929292ff'}
            endColor={'#929292ff'}
            offset={[0, 35]}
            style={{ width: '100%' }}
          >
            <Pressable
              style={styles.gameBtn}
              onPress={() =>
                gameWinner
                  ? reloadGame('A new game has started. Good luck!')
                  : reloadGame(
                      'The current game was reset. Starting a new game...',
                    )
              }
            >
              <Text style={styles.gameBtnText}>
                {gameWinner ? 'Start New Game' : 'Reset Game'}
              </Text>
            </Pressable>
          </Shadow>
        </View>
      </SafeAreaView>
      <Toast />
    </>
  );
}

const styles = StyleSheet.create({
  viewMain: {
    backgroundColor: '#232c46',
    height: '100%',
    padding: 15,
  },

  //
  playerInfo: {
    height: 50,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },

  gameTurnTxt: {
    fontSize: 15,
    color: '#FFFFFF',
    fontWeight: '600',
    fontFamily: 'JosefinSans-Medium',
  },

  playerCard: {
    flex: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },

  playerCardTxt: {
    color: 'white',
    fontSize: 15,
    fontFamily: 'JosefinSans-Medium',
  },

  viewPlayerlist: {
    flex: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },

  players: {
    borderWidth: 1,
    borderRadius: 10,
    borderColor: '#b9b9b9b4',

    width: 150,
    backgroundColor: '#3f4c6a',
    padding: 10,
  },
  board: {
    backgroundColor: '#3e4e6a',
    borderRadius: 15,
    flex: 0,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 8,
  },
  grid: {
    flex: 0,
  },
  card: {
    height: 100,
    aspectRatio: 1,
    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: '#202a42',
    borderRadius: 15,
    margin: 8,
  },
  winnerInfo: {
    borderRadius: 8,
    backgroundColor: '#314164ff',
    shadowOpacity: 0.1,
    marginBottom: 15,
  },
  winnerTxt: {
    fontSize: 20,
    color: '#FFFFFF',
    fontWeight: '600',
    textTransform: 'capitalize',
    fontFamily: 'JosefinSans-Medium',
  },
  gameBtn: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 55,
    width: '100%',
    borderRadius: 10,
    backgroundColor: '#ffffff',
    marginTop: 30,
  },
  gameBtnText: {
    fontSize: 20,
    color: '#000000ff',
    fontFamily: 'JosefinSans-Medium',
  },
});

export default App;
