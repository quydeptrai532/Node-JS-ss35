import { useAppDispatch, useAppSelector } from "../../hooks/useCustomRedux";
import { toggleLanguage } from "../../slices/languageSlice";

export default function LanguageSwitcher() {
    const language = useAppSelector((state) => state.language.value);
    const dispatch = useAppDispatch();

    const translations = {
        en: {
            greeting: "Hello, welcome!",
            button: "Switch to Vietnamese",
        },
        vi: {
            greeting: "Xin chào, chào mừng bạn!",
            button: "Chuyển sang tiếng Anh",
        },
    };

    return (
        <div style={{ textAlign: "center", marginTop: 50 }}>
            <h1>{translations[language].greeting}</h1>
            <button onClick={() => dispatch(toggleLanguage())}>
                {translations[language].button}
            </button>
        </div>
    );
}
