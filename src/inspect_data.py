import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score
from sklearn.metrics import classification_report
from sklearn.metrics import confusion_matrix
from sklearn.pipeline import Pipeline
import joblib

df=pd.read_csv("data/reviews.csv")
print(df.head())
print(df.columns)
print(df.info())
print(df.isnull().sum())

print(df["Sentiment"].value_counts())
print(df["Sentiment"].value_counts(normalize=True)*100)

print("Duplicate rows:",df.duplicated().sum())
duplicates=df[df.duplicated()]
print(duplicates.head())
clean_df=df.drop_duplicates()
print("Original rows:",len(df))
print("after remove duplicates:",len(clean_df))

print(clean_df["Sentiment"].value_counts())
print(clean_df[["Summary","Sentiment"]].isnull().sum())

final_df=clean_df.dropna(subset=["Summary"])
print("before removing missing summaries:",len(clean_df))
print("after removing missing summaries:",len(final_df))
print(final_df.isnull().sum())
print(final_df["Summary"].head(10))
print(final_df["Summary"].sample(15).to_list())

def clean_text(text):
    text=text.lower()
    text=" ".join(text.split())
    return text

final_df["cleaned_summary"]=final_df["Summary"].apply(clean_text)
print(final_df["cleaned_summary"].head(10))
print(final_df["cleaned_summary"].isnull().sum())

X=final_df["cleaned_summary"]
y=final_df["Sentiment"]
print("X shape:", X.shape)
print("y shape:", y.shape)
print(type(X))
print(type(y))
print("\nInput examples:")
print(X.head())
print("\nTarget examples:")
print(y.head())

X_train,X_test,y_train,y_test=train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42,
    stratify=y
)
print("Training reviews:", len(X_train))
print("Testing reviews:", len(X_test))
print("\nTraining distribution:")
print(y_train.value_counts(normalize=True) * 100)
print("\nTesting distribution:")
print(y_test.value_counts(normalize=True) * 100)

tfidf = TfidfVectorizer()
X_train_tfidf = tfidf.fit_transform(X_train)
X_test_tfidf = tfidf.transform(X_test)
print("Training shape:", X_train_tfidf.shape)
print("Testing shape:", X_test_tfidf.shape)
print("Vocabulary size:", len(tfidf.vocabulary_))

model=LogisticRegression(max_iter=1000)
model.fit(X_train_tfidf,y_train)
print("Model training completed!")

y_pred=model.predict(X_test_tfidf)
print(y_pred[:10])

accuracy = accuracy_score(y_test, y_pred)
print("Model Accuracy:", accuracy)
print("Accuracy Percentage:", accuracy * 100)

print(classification_report(y_test, y_pred))

cm = confusion_matrix(
    y_test,
    y_pred,
    labels=["negative", "neutral", "positive"]
)
print(cm)

model_balanced=LogisticRegression(max_iter=1000,class_weight="balanced")
model_balanced.fit(X_train_tfidf,y_train)
print("Balanced model successfully trained")

y_pred_balanced=model_balanced.predict(X_test_tfidf)

print(classification_report(y_test, y_pred_balanced))

tfidf = TfidfVectorizer()

tfidf_bigram=TfidfVectorizer(ngram_range=(1, 2))
X_train_bigram = tfidf_bigram.fit_transform(X_train)
X_test_bigram = tfidf_bigram.transform(X_test)
print("Training shape:", X_train_bigram.shape)
print("Testing shape:", X_test_bigram.shape)
print("Vocabulary size:", len(tfidf_bigram.vocabulary_))

model_bigram = LogisticRegression(max_iter=1000)
model_bigram.fit(X_train_bigram, y_train)
print("Bigram model training completed!")

y_pred_bigram = model_bigram.predict(X_test_bigram)

print(classification_report(y_test, y_pred_bigram))

results = pd.DataFrame({
    "Model": ["Original", "Balanced", "Bigram"],
    "Accuracy": [0.9229, 0.88, 0.93],
    "Negative_Recall": [0.84, 0.86, 0.87],
    "Neutral_Recall": [0.41, 0.68, 0.38],
    "Macro_F1": [0.77, 0.74, 0.78]
})
print(results)

model_final = LogisticRegression(max_iter=1000,class_weight="balanced")
model_final.fit(X_train_bigram, y_train)
print("final model training completed!")

y_pred_final = model_final.predict(X_test_bigram)

print(classification_report(y_test, y_pred_final))

pipeline = Pipeline([
    ("tfidf", tfidf_bigram),
    ("classifier", model_final)
])
pipeline.fit(X_train, y_train)

y_pred_pipeline = pipeline.predict(X_test)

print(classification_report(y_test, y_pred_pipeline))

joblib.dump(pipeline, "artifacts/sentiment_pipeline.joblib")

loaded_pipeline = joblib.load(
    "artifacts/sentiment_pipeline.joblib"
)

new_reviews = [
    "This product is amazing",
    "Very poor quality",
    "The product is okay"
]

predictions = loaded_pipeline.predict(new_reviews)

for review, prediction in zip(new_reviews, predictions):
    print("Review:", review)
    print("Predicted Sentiment:", prediction)
    print()
