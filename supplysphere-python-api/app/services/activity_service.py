from app.core.database import get_connection


def create_activity(activity):

    connection = get_connection()

    try:
        cursor = connection.execute(
            """
            INSERT INTO ai_activity
            (
                request_type,
                reference,
                model,
                status,
                confidence,
                reasoning,
                source
            )
            VALUES (?, ?, ?, ?, ?, ?, ?)
            """,
            (
                activity.request_type,
                activity.reference,
                activity.model,
                activity.status,
                activity.confidence,
                activity.reasoning,
                activity.source
            )
        )

        connection.commit()

        return {
            "message": "AI activity saved successfully",
            "id": cursor.lastrowid
        }

    finally:
        connection.close()


def get_all_activities():

    connection = get_connection()

    try:
        cursor = connection.execute(
            """
            SELECT *
            FROM ai_activity
            ORDER BY created_at DESC, id DESC
            """
        )

        return [
            dict(row)
            for row in cursor.fetchall()
        ]

    finally:
        connection.close()