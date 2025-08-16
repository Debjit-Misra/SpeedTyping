import React, { useState, useEffect, useRef, useCallback } from 'react';
import { RotateCcw, Clock, Target, Zap, Moon, Sun, BarChart3, Keyboard, Play, Pause } from 'lucide-react';

const TypingSpeedTest = () => {
  const [words, setWords] = useState([]);
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentCharIndex, setCurrentCharIndex] = useState(0);
  const [userInput, setUserInput] = useState('');
  const [isActive, setIsActive] = useState(false);
  const [timeLeft, setTimeLeft] = useState(60);
  const [startTime, setStartTime] = useState(null);
  const [correctChars, setCorrectChars] = useState(0);
  const [totalChars, setTotalChars] = useState(0);
  const [wpm, setWpm] = useState(0);
  const [accuracy, setAccuracy] = useState(100);
  const [isFinished, setIsFinished] = useState(false);
  const [errors, setErrors] = useState(0);
  const [selectedTime, setSelectedTime] = useState(60);
  const [typedWords, setTypedWords] = useState({});
  const [isDarkTheme, setIsDarkTheme] = useState(true);
  const [showStats, setShowStats] = useState(false);
  const inputRef = useRef(null);
  const intervalRef = useRef(null);

  const wordsList = [
    "the", "of", "and", "to", "a", "in", "for", "is", "on", "that", "by", "this", "with", "i", "you", "it", "not", "or", "be", "are",
    "from", "at", "as", "your", "all", "have", "new", "more", "an", "was", "we", "will", "home", "can", "us", "about", "if", "page",
    "my", "has", "search", "free", "but", "our", "one", "other", "do", "no", "information", "time", "they", "site", "he", "up",
    "may", "what", "which", "their", "news", "out", "use", "any", "there", "see", "only", "so", "his", "when", "contact", "here",
    "business", "who", "web", "also", "now", "help", "get", "pm", "view", "online", "c", "e", "first", "am", "been", "would",
    "how", "were", "me", "s", "services", "some", "these", "click", "its", "like", "service", "x", "than", "find", "price",
    "date", "back", "top", "people", "had", "list", "name", "just", "over", "state", "year", "day", "into", "email", "two",
    "health", "n", "world", "re", "next", "used", "go", "b", "work", "last", "most", "products", "music", "buy", "data",
    "make", "them", "should", "product", "system", "post", "her", "city", "t", "add", "policy", "number", "such", "please",
    "available", "copyright", "support", "message", "after", "best", "software", "then", "jan", "good", "video", "well", "d",
    "where", "info", "rights", "public", "books", "high", "school", "through", "m", "each", "links", "she", "review", "years",
    "order", "very", "privacy", "book", "items", "company", "r", "read", "group", "sex", "need", "many", "user", "said",
    "does", "set", "under", "general", "research", "university", "january", "mail", "full", "map", "reviews", "program",
    "life", "know", "games", "way", "days", "management", "p", "part", "could", "great", "united", "hotel", "real", "f",
    "item", "international", "center", "must", "store", "travel", "comments", "made", "development", "report", "off", "member",
    "details", "line", "terms", "before", "hotels", "did", "send", "right", "type", "because", "local", "those", "using",
    "results", "office", "education", "national", "car", "design", "take", "posted", "internet", "address", "community",
    "within", "states", "area", "want", "phone", "dvd", "shipping", "reserved", "subject", "between", "forum", "family",
    "l", "long", "based", "w", "code", "show", "o", "even", "black", "check", "special", "prices", "website", "index",
    "being", "women", "much", "sign", "file", "link", "open", "today", "technology", "south", "case", "project", "same",
    "pages", "uk", "version", "section", "own", "found", "sports", "house", "related", "security", "both", "g", "county",
    "american", "photo", "game", "members", "power", "while", "care", "network", "down", "computer", "systems", "three",
    "total", "place", "end", "following", "download", "h", "him", "without", "per", "access", "think", "north", "resources",
    "current", "posts", "big", "media", "law", "control", "water", "history", "pictures", "size", "art", "personal",
    "since", "including", "guide", "shop", "directory", "board", "location", "change", "white", "text", "small", "rating",
    "rate", "government", "children", "during", "usa", "return", "students", "v", "shopping", "account", "times", "sites",
    "level", "digital", "profile", "previous", "form", "events", "love", "old", "john", "main", "call", "hours", "image",
    "department", "title", "description", "non", "k", "y", "insurance", "another", "why", "shall", "property", "class",
    "cd", "still", "money", "quality", "every", "listing", "content", "country", "private", "little", "visit", "save",
    "tools", "low", "reply", "customer", "december", "compare", "movies", "include", "college", "value", "article", "york",
    "man", "card", "jobs", "provide", "j", "food", "source", "author", "different", "press", "u", "learn", "sale", "around",
    "print", "course", "job", "canada", "process", "teen", "room", "stock", "training", "too", "credit", "point", "join",
    "science", "men", "categories", "advanced", "west", "sales", "look", "english", "left", "team", "estate", "box",
    "conditions", "select", "windows", "photos", "gay", "thread", "week", "category", "note", "live", "large", "gallery",
    "table", "register", "however", "june", "october", "november", "market", "library", "really", "action", "start",
    "series", "model", "features", "air", "industry", "plan", "human", "provided", "tv", "yes", "required", "second",
    "hot", "accessories", "cost", "movie", "forums", "march", "la", "september", "better", "say", "questions", "july",
    "yahoo", "going", "medical", "test", "friend", "come", "dec", "server", "pc", "study", "application", "cart", "staff",
    "articles", "san", "feedback", "again", "play", "looking", "issues", "april", "never", "users", "complete", "street",
    "topic", "comment", "financial", "things", "working", "against", "standard", "tax", "person", "below", "mobile",
    "less", "got", "blog", "party", "payment", "equipment", "login", "student", "let", "programs", "offers", "legal",
    "above", "recent", "park", "stores", "side", "act", "problem", "red", "give", "memory", "performance", "social",
    "q", "august", "quote", "language", "story", "sell", "options", "experience", "rates", "create", "key", "body",
    "young", "america", "important", "field", "few", "east", "paper", "single", "ii", "age", "activities", "club", "example",
    "girls", "additional", "password", "z", "latest", "something", "road", "gift", "question", "changes", "night", "ca",
    "hard", "texas", "oct", "pay", "four", "poker", "status", "browse", "issue", "range", "building", "seller", "court",
    "february", "always", "result", "audio", "light", "write", "war", "nov", "offer", "blue", "groups", "al", "easy",
    "given", "files", "event", "release", "analysis", "request", "fax", "china", "making", "picture", "needs", "possible",
    "might", "professional", "yet", "month", "major", "star", "areas", "future", "space", "committee", "hand", "sun",
    "cards", "problems", "london", "washington", "meeting", "rss", "become", "interest", "id", "child", "keep", "enter",
    "california", "porn", "share", "similar", "garden", "schools", "million", "added", "reference", "companies", "listed",
    "baby", "learning", "energy", "run", "delivery", "net", "popular", "term", "film", "stories", "put", "computers",
    "journal", "reports", "co", "try", "welcome", "central", "images", "president", "notice", "god", "original", "head",
    "radio", "until", "cell", "color", "self", "council", "away", "includes", "track", "australia", "discussion", "archive",
    "once", "others", "entertainment", "agreement", "format", "least", "society", "months", "log", "safety", "friends",
    "sure", "faq", "trade", "edition", "cars", "messages", "marketing", "tell", "further", "updated", "association",
    "able", "having", "provides", "david", "fun", "already", "green", "studies", "close", "common", "drive", "specific",
    "several", "gold", "feb", "living", "sep", "collection", "called", "short", "arts", "lot", "ask", "display", "limited",
    "powered", "solutions", "means", "director", "daily", "beach", "past", "natural", "whether", "due", "et", "electronics",
    "five", "upon", "period", "planning", "database", "says", "official", "weather", "land", "average", "done", "technical",
    "window", "france", "pro", "region", "island", "record", "direct", "microsoft", "conference", "environment", "records",
    "st", "district", "calendar", "costs", "style", "url", "front", "statement", "update", "parts", "aug", "ever", "downloads",
    "early", "miles", "sound", "resource", "present", "applications", "either", "ago", "document", "word", "so", "works",
    "material", "management", "match", "application", "downloads", "version", "section", "own", "found", "sports", "house"
  ];

  const generateWords = useCallback(() => {
    const shuffled = [...wordsList].sort(() => 0.5 - Math.random());
    setWords(shuffled.slice(0, 200));
  }, []);

  useEffect(() => {
    generateWords();
  }, [generateWords]);

  useEffect(() => {
    if (isActive && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft(time => {
          if (time <= 1) {
            setIsActive(false);
            setIsFinished(true);
            return 0;
          }
          return time - 1;
        });
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }

    return () => clearInterval(intervalRef.current);
  }, [isActive, timeLeft]);

  const calculateStats = useCallback(() => {
    if (startTime) {
      const timeElapsed = (Date.now() - startTime) / 1000 / 60; // in minutes
      const wordsTyped = correctChars / 5; // standard: 5 chars = 1 word
      const currentWpm = timeElapsed > 0 ? Math.round(wordsTyped / timeElapsed) : 0;
      const currentAccuracy = totalChars > 0 ? Math.round((correctChars / totalChars) * 100) : 100;

      setWpm(currentWpm);
      setAccuracy(currentAccuracy);
    }
  }, [startTime, correctChars, totalChars]);

  useEffect(() => {
    calculateStats();
  }, [calculateStats, correctChars, totalChars]);

  const handleInputChange = (e) => {
    const value = e.target.value;

    if (!isActive && !isFinished) {
      setIsActive(true);
      setStartTime(Date.now());
    }

    if (value.endsWith(' ')) {
      // Word completed
      const typedWord = value.trim();
      const currentWord = words[currentWordIndex];

      // Store what was typed for this word
      setTypedWords(prev => ({ ...prev, [currentWordIndex]: typedWord }));

      if (typedWord === currentWord) {
        setCorrectChars(prev => prev + currentWord.length + 1); // +1 for space
      } else {
        setErrors(prev => prev + 1);
      }

      setTotalChars(prev => prev + Math.max(typedWord.length, currentWord.length) + 1);
      setCurrentWordIndex(prev => prev + 1);
      setCurrentCharIndex(0);
      setUserInput('');
    } else {
      setUserInput(value);
      const currentWord = words[currentWordIndex];
      if (currentWord) {
        setCurrentCharIndex(value.length);
      }
    }
  };

  const handleKeyDown = (e) => {
    // Handle backspace to previous word
    if (e.key === 'Backspace' && userInput === '' && currentCharIndex === 0 && currentWordIndex > 0) {
      e.preventDefault();

      const prevWordIndex = currentWordIndex - 1;
      const prevWord = words[prevWordIndex];
      const prevTypedWord = typedWords[prevWordIndex] || '';

      setCurrentWordIndex(prevWordIndex);
      setCurrentCharIndex(prevTypedWord.length);
      setUserInput(prevTypedWord);

      // Remove the last word from typedWords since we're going back to edit it
      setTypedWords(prev => {
        const newTypedWords = { ...prev };
        delete newTypedWords[prevWordIndex];
        return newTypedWords;
      });

      // Adjust stats since we're removing the last word
      if (prevTypedWord === prevWord) {
        setCorrectChars(prev => prev - prevWord.length - 1); // -1 for space
      } else {
        setErrors(prev => prev - 1);
      }
      setTotalChars(prev => prev - Math.max(prevTypedWord.length, prevWord.length) - 1);
    }
  };

  const resetTest = () => {
    setCurrentWordIndex(0);
    setCurrentCharIndex(0);
    setUserInput('');
    setIsActive(false);
    setTimeLeft(selectedTime);
    setStartTime(null);
    setCorrectChars(0);
    setTotalChars(0);
    setWpm(0);
    setAccuracy(100);
    setIsFinished(false);
    setErrors(0);
    setTypedWords({});
    generateWords();
    inputRef.current?.focus();
  };

  const changeTimeLimit = (time) => {
    setSelectedTime(time);
    setTimeLeft(time);
    resetTest();
  };

  const getCharClass = (wordIndex, charIndex) => {
    if (wordIndex < currentWordIndex) {
      // Past words - check if they were typed correctly
      const originalChar = words[wordIndex][charIndex];
      const typedWord = typedWords[wordIndex] || '';
      const typedChar = typedWord[charIndex];

      if (charIndex >= typedWord.length) {
        // Character was missing (word was too short)
        return isDarkTheme ? 'text-red-400 bg-red-400/20' : 'text-red-600 bg-red-100';
      }

      return typedChar === originalChar ?
        (isDarkTheme ? 'text-emerald-400' : 'text-emerald-600') :
        (isDarkTheme ? 'text-red-400' : 'text-red-600');
    } else if (wordIndex === currentWordIndex) {
      // Current word being typed
      if (charIndex < currentCharIndex) {
        const currentWord = words[currentWordIndex];
        const typedChar = userInput[charIndex];
        const expectedChar = currentWord[charIndex];
        return typedChar === expectedChar ?
          (isDarkTheme ? 'text-emerald-400' : 'text-emerald-600') :
          (isDarkTheme ? 'text-red-400' : 'text-red-600');
      } else if (charIndex === currentCharIndex) {
        return isDarkTheme ? 'bg-amber-400 text-gray-900' : 'bg-amber-300 text-gray-900';
      }
    }
    return isDarkTheme ? 'text-gray-400' : 'text-gray-600';
  };

  const getWordClass = (wordIndex) => {
    if (wordIndex === currentWordIndex) {
      return isDarkTheme ? 'border-l-2 border-amber-400 pl-1' : 'border-l-2 border-amber-500 pl-1';
    } else if (wordIndex < currentWordIndex) {
      // Check if this word was typed correctly
      const originalWord = words[wordIndex];
      const typedWord = typedWords[wordIndex] || '';
      if (originalWord !== typedWord) {
        return isDarkTheme ? 'text-red-400 bg-red-400/10 px-1 rounded' : 'text-red-600 bg-red-100 px-1 rounded';
      }
    }
    return '';
  };

  const toggleTheme = () => {
    setIsDarkTheme(!isDarkTheme);
  };

  const toggleStats = () => {
    setShowStats(!showStats);
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDarkTheme
      ? 'bg-[#262a33]'
      : 'bg-[#FAF9F6]'
      }`}>
      <div className="max-w-7xl mx-auto pt-6 px-6">
        {/* Header Section */}
        <div className="text-center mb-6">
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center space-x-2">
              <div className={`p-3 rounded-xl ${isDarkTheme ? 'bg-[#2b3039]' : 'bg-white/80'
                } shadow-lg backdrop-blur-sm`}>
                <Keyboard className={`w-6 h-6 ${isDarkTheme ? 'text-amber-400' : 'text-amber-600'
                  }`} />
              </div>
              <div>
                <h1 className={`text-2xl font-bold mb-2 bg-gradient-to-r ${isDarkTheme
                  ? 'bg-[#ffb900]'
                  : 'bg-[#454444]'
                  } bg-clip-text text-transparent`}>
                  SpeedTyping
                </h1>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <button
                onClick={toggleStats}
                className={`p-3 rounded-xl transition-all duration-200 ${isDarkTheme
                  ? 'bg-[#2b3039] hover:bg-gray-700/50'
                  : 'bg-white/80 hover:bg-gray-100/80'
                  } shadow-lg backdrop-blur-sm`}
                title="Toggle Statistics"
              >
                <BarChart3 className={`w-6 h-6 ${isDarkTheme ? 'text-blue-400' : 'text-blue-600'
                  }`} />
              </button>

              <button
                onClick={toggleTheme}
                className={`p-3 rounded-xl transition-all duration-200 ${isDarkTheme
                  ? 'bg-[#2b3039] hover:bg-gray-700/50'
                  : 'bg-white/80 hover:bg-gray-100/80'
                  } shadow-lg backdrop-blur-sm`}
                title="Toggle Theme"
              >
                {isDarkTheme ? (
                  <Sun className="w-6 h-6 text-amber-400" />
                ) : (
                  <Moon className="w-6 h-6 text-gray-600" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Time Selection */}
        <div className="flex justify-center mb-6">
          <div className={`p-1 rounded-2xl ${isDarkTheme ? 'bg-[#2b3039]' : 'bg-white/80'
            } shadow-lg backdrop-blur-sm`}>
            <div className="flex space-x-1">
              {[15, 30, 60, 120].map((time) => (
                <button
                  key={time}
                  onClick={() => changeTimeLimit(time)}
                  className={`px-3 py-1 rounded-xl font-semibold transition-all duration-200 ${selectedTime === time
                    ? isDarkTheme
                      ? 'bg-[#393c43] text-[#ffb900] shadow-lg'
                      : 'bg-[#d0cbcb]'
                    : isDarkTheme
                      ? 'text-gray-300 hover:bg-gray-700/50 hover:text-white'
                      : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                    }`}
                >
                  {time}s
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Stats Dashboard */}
        <div className={`grid grid-cols-2 md:grid-cols-4 gap-6 mb-8 ${showStats ? 'block' : 'hidden'
          }`}>
          <div className={`p-3 rounded-2xl ${isDarkTheme ? 'bg-[#2b3039]' : 'bg-white/80'
            } shadow-lg backdrop-blur-sm border ${isDarkTheme ? 'border-gray-700/50' : 'border-gray-200/50'
            }`}>
            <div className="flex items-center space-x-3">
              <div className={`p-2 rounded-xl ${isDarkTheme ? 'bg-blue-500/20' : 'bg-blue-100'
                }`}>
                <Clock className={`w-4 h-4 ${isDarkTheme ? 'text-blue-400' : 'text-blue-600'
                  }`} />
              </div>
              <div>
                <p className={`text-sm ${isDarkTheme ? 'text-gray-400' : 'text-gray-500'
                  }`}>Time Remaining</p>
                <p className={`text-xl font-bold ${isDarkTheme ? 'text-blue-400' : 'text-blue-600'
                  }`}>{timeLeft}s</p>
              </div>
            </div>
          </div>

          <div className={`p-3 rounded-2xl ${isDarkTheme ? 'bg-[#2b3039]' : 'bg-white/80'
            } shadow-lg backdrop-blur-sm border ${isDarkTheme ? 'border-gray-700/50' : 'border-gray-200/50'
            }`}>
            <div className="flex items-center space-x-3">
              <div className={`p-3 rounded-xl ${isDarkTheme ? 'bg-emerald-500/20' : 'bg-emerald-100'
                }`}>
                <Zap className={`w-4 h-4 ${isDarkTheme ? 'text-emerald-400' : 'text-emerald-600'
                  }`} />
              </div>
              <div>
                <p className={`text-sm ${isDarkTheme ? 'text-gray-400' : 'text-gray-500'
                  }`}>Words Per Minute</p>
                <p className={`text-xl font-bold ${isDarkTheme ? 'text-emerald-400' : 'text-emerald-600'
                  }`}>{wpm} WPM</p>
              </div>
            </div>
          </div>

          <div className={`p-3 rounded-2xl ${isDarkTheme ? 'bg-[#2b3039]' : 'bg-white/80'
            } shadow-lg backdrop-blur-sm border ${isDarkTheme ? 'border-gray-700/50' : 'border-gray-200/50'
            }`}>
            <div className="flex items-center space-x-3">
              <div className={`p-3 rounded-xl ${isDarkTheme ? 'bg-amber-500/20' : 'bg-amber-100'
                }`}>
                <Target className={`w-4 h-4 ${isDarkTheme ? 'text-amber-400' : 'text-amber-600'
                  }`} />
              </div>
              <div>
                <p className={`text-sm ${isDarkTheme ? 'text-gray-400' : 'text-gray-500'
                  }`}>Accuracy</p>
                <p className={`text-xl font-bold ${isDarkTheme ? 'text-amber-400' : 'text-amber-600'
                  }`}>{accuracy}%</p>
              </div>
            </div>
          </div>

          <div className={`p-3 rounded-2xl ${isDarkTheme ? 'bg-[#2b3039]' : 'bg-white/80'
            } shadow-lg backdrop-blur-sm border ${isDarkTheme ? 'border-gray-700/50' : 'border-gray-200/50'
            }`}>
            <div className="flex items-center space-x-3">
              <div className={`p-3 rounded-xl ${isDarkTheme ? 'bg-red-500/20' : 'bg-red-100'
                }`}>
                <span className={`text-lg font-bold ${isDarkTheme ? 'text-red-400' : 'text-red-600'
                  }`}>!</span>
              </div>
              <div>
                <p className={`text-sm ${isDarkTheme ? 'text-gray-400' : 'text-gray-500'
                  }`}>Errors</p>
                <p className={`text-2xl font-bold ${isDarkTheme ? 'text-red-400' : 'text-red-600'
                  }`}>{errors}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Typing Area */}
        <div className={`rounded-2xl p-8 mx-6 mb-8 relative overflow-hidden ${isDarkTheme ? 'bg-[#2a2e38]' : 'bg-[#f0eeee]'
          } backdrop-blur-sm border ${isDarkTheme ? 'border-[#353940]' : 'border-[#eaeaea]'
          }`}>
          <div className="text-2xl leading-relaxed font-mono relative z-10" style={{ lineHeight: '2.5' }}>
            {words.slice(0, 50).map((word, wordIndex) => (
              <span
                key={wordIndex}
                className={`inline-block mr-3 ${getWordClass(wordIndex)}`}
              >
                {word.split('').map((char, charIndex) => (
                  <span
                    key={charIndex}
                    className={getCharClass(wordIndex, charIndex)}
                  >
                    {char}
                  </span>
                ))}
              </span>
            ))}
          </div>

        </div>

        {/* Input Section */}
        <div className="flex justify-center mb-8">
          <div className="w-full max-w-2xl">
            <div className={`p-4 rounded-2xl ${isDarkTheme ? 'bg-[#2a2e38]' : 'bg-white/80'
              } shadow-lg backdrop-blur-sm border ${isDarkTheme ? 'border-[#353940]' : 'border-gray-200/50'
              }`}>
              <input
                ref={inputRef}
                type="text"
                value={userInput}
                onChange={handleInputChange}
                onKeyDown={handleKeyDown}
                className={`w-full px-6 py-4 bg-transparent border-1 rounded-xl focus:outline-none focus:ring-4 transition-all duration-200 text-xl font-mono ${isDarkTheme
                  ? 'border-[#ffb900] focus:border-[#ffb900] focus:ring-[#dec5a0] text-white placeholder-gray-400'
                  : 'border-gray-300 focus:border-[#8f8e8e] focus:ring-[#d0cbcb] text-gray-900 placeholder-gray-500'
                  }`}
                placeholder={isFinished ? "Test completed!" : "Start typing..."}
                disabled={isFinished || timeLeft === 0}
                autoFocus
                style={{ caretColor: isDarkTheme ? '#ffb900' : '#2563eb' }}
              />
            </div>
          </div>
        </div>

        {/* Control Buttons */}
        <div className="flex justify-center space-x-4 pb-4">
          <button
            onClick={resetTest}
            className={`flex items-center space-x-3 px-8 py-4 rounded-xl font-semibold transition-all duration-200 ${isDarkTheme
              ? 'bg-[#393c43] text-[#ffb900] shadow-lg'
              : 'bg-[#d0cbcb] hover:bg-gray-300/50 text-gray-700 hover:text-gray-900 border border-gray-300'
              }`}
          >
            <RotateCcw className="w-5 h-5" />
            <span>Reset Test</span>
          </button>

          <button
            onClick={toggleStats}
            className={`flex items-center space-x-3 px-8 py-4 rounded-xl font-semibold transition-all duration-200 ${isDarkTheme
              ? 'bg-[#393c43] text-[#ffb900] shadow-lg'
              : 'bg-[#d0cbcb] hover:bg-gray-300/50 text-gray-700 hover:text-gray-900 border border-gray-300/50'
              }`}
          >
            <BarChart3 className="w-5 h-5" />
            <span>{showStats ? 'Hide Stats' : 'Show Stats'}</span>
          </button>
        </div>

        {/* Results Modal */}
        {isFinished && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className={`rounded-2xl p-8 max-w-md w-full mx-4 shadow-2xl ${isDarkTheme ? 'bg-[#393c43]' : 'bg-white/95'
              } backdrop-blur-sm border ${isDarkTheme ? 'border-white/30' : 'border-gray-200/50'
              }`}>
              <div className="text-center mb-8">
                <div className={`w-20 h-20 mx-auto mb-4 rounded-full flex items-center justify-center bg-[#484646]`}>
                  <Keyboard className="w-10 h-10 text-[#ffb900]" />
                </div>
                <h2 className={`text-3xl font-bold mb-2 ${isDarkTheme ? 'text-white' : 'text-gray-900'
                  }`}>
                  Test Complete!
                </h2>
                <p className={`${isDarkTheme ? 'text-gray-300' : 'text-gray-600'
                  }`}>
                  Great job! Here are your results:
                </p>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex justify-between items-center p-3 rounded-xl bg-gradient-to-r from-emerald-500/10 to-emerald-600/10">
                  <span className={`font-medium ${isDarkTheme ? 'text-gray-300' : 'text-gray-700'
                    }`}>Words Per Minute:</span>
                  <span className="text-2xl font-bold text-emerald-500">{wpm} WPM</span>
                </div>
                <div className="flex justify-between items-center p-3 rounded-xl bg-gradient-to-r from-amber-500/10 to-amber-600/10">
                  <span className={`font-medium ${isDarkTheme ? 'text-gray-300' : 'text-gray-700'
                    }`}>Accuracy:</span>
                  <span className="text-2xl font-bold text-amber-500">{accuracy}%</span>
                </div>
                <div className="flex justify-between items-center p-3 rounded-xl bg-gradient-to-r from-red-500/10 to-red-600/10">
                  <span className={`font-medium ${isDarkTheme ? 'text-gray-300' : 'text-gray-700'
                    }`}>Total Errors:</span>
                  <span className="text-2xl font-bold text-red-500">{errors}</span>
                </div>
                <div className="flex justify-between items-center p-3 rounded-xl bg-gradient-to-r from-blue-500/10 to-blue-600/10">
                  <span className={`font-medium ${isDarkTheme ? 'text-gray-300' : 'text-gray-700'
                    }`}>Characters Typed:</span>
                  <span className="text-2xl font-bold text-blue-500">{totalChars}</span>
                </div>
              </div>

              <button
                onClick={resetTest}
                className={`w-full py-4 rounded-xl font-semibold transition-all duration-200 text-xl bg-[#d0cbcb] text-black shadow-lg`}
              >
                Try Again
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TypingSpeedTest;